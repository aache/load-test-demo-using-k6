import http from 'k6/http';
import { check } from 'k6';

export const options = {
  scenarios: {
    constant_requests: {
      executor: 'constant-arrival-rate',
      rate: 100000,            // target RPS
      timeUnit: '1s',
      duration: '20s',        // test duration
      preAllocatedVUs: 2000,  // VUs allocated initially (tune)
      maxVUs: 5000,           // maximum VUs k6 can spin up if needed
    },
  },
  thresholds: {
    'http_req_duration': ['p(95)<500'], // 95% under 500ms - tune as per expectation
  },
};

export default function () {
  const res = http.get('http://localhost:8080/hello', { tags: { name: 'ping' } });
  check(res, { 'status 200': (r) => r.status === 200 });
}