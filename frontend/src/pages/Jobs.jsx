import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import axiosClient from '@/utils/axiosClient';


const Jobs = () => {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const keyword = searchParams.get('keyword') || '';
  const location = searchParams.get('location') || '';

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {

        const response = await axiosClient.get('/occupations/search', {
          params: {
            keyword: keyword,
            location: location,
          },
        });

        const jobsData = response.data?.data ?? response.data ?? [];
        if (Array.isArray(jobsData)) {
          setJobs(jobsData);
        } else {
          console.warn("API response for jobs is not an array:", jobsData);
          setJobs([]);
        }
      } catch (err) {
        console.error("Error fetching jobs:", err);
        const apiError = err.response?.data?.message || err.message;
        setError(`Không thể tải danh sách công việc. Lỗi từ máy chủ: ${apiError || 'Không có thông tin chi tiết'}`);

      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [keyword, location]); // Chạy lại effect khi keyword hoặc location thay đổi

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center my-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="danger">
          <Alert.Heading>Đã xảy ra lỗi!</Alert.Heading>
          <p>{error}</p> 
          <hr />
          <p className="mb-0">Vui lòng kiểm tra lại kết nối hoặc liên hệ với quản trị viên. Đảm bảo rằng API endpoint <code>/occupations/search</code> đang hoạt động.</p>

        </Alert>);
    }

    if (jobs.length === 0) {
      return <Alert variant="info">Không tìm thấy công việc nào phù hợp với tiêu chí của bạn.</Alert>;
    }

    return (
      <Row>
        {jobs.map((job) => (
          // Sử dụng job.id nếu có, nếu không thì dùng index để tránh lỗi key
          <Col md={4} key={job.id} className="mb-4">
            {/* Hiển thị thông tin job cơ bản bằng Card của Bootstrap */}
            <Card>
              <Card.Body>
                <Card.Title>{job.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{job.company?.name || 'N/A'}</Card.Subtitle>
                <Card.Text>
                  {/* Sử dụng optional chaining để tránh lỗi nếu job không có các thuộc tính này */}
                  <strong>Lương:</strong> {job.salary || 'Thỏa thuận'} <br />
                  <strong>Địa điểm:</strong> {job.location?.name || 'N/A'}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4">
        {keyword || location 
          ? `Kết quả tìm kiếm ${keyword ? `cho "${keyword}"` : ''} ${location ? `tại "${location}"` : ''}`
          : 'Tất cả công việc'}
      </h2>
      {renderContent()}
    </Container>
  );
};

export default Jobs;