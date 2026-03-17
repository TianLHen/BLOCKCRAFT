import React from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="max-w-lg w-full mx-4">
        <EmptyState
          icon="🏚️"
          title="页面不存在"
          description="看起来你找到了一个未完工的矿洞...这个页面不存在或者已经被移除了。"
          action={
            <div className="flex gap-4 justify-center">
              <Link to="/">
                <Button variant="primary">
                  🏠 返回首页
                </Button>
              </Link>
              <Button variant="secondary" onClick={() => window.history.back()}>
                ← 返回上页
              </Button>
            </div>
          }
        />
      </div>
    </div>
  );
};

export default NotFound;
