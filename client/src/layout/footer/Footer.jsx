//TODO MUI Components
import { Container, Typography, Divider } from "@mui/material";
//TODO Icons
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Article,
  Comment,
  Person,
} from "@mui/icons-material";
//TODO Main Component
const Footer = () => {
  return ( 
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <Container className="py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <Typography variant="h6" className="text-white mb-4">
              About Platform
            </Typography>

            <p className="text-sm">
              A modern articles platform where writers can publish content and
              readers can interact through comments and discussions.
            </p>
          </div>

          {/* Features */}
          <div>
            <Typography variant="h6" className="text-white mb-4">
              Features
            </Typography>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Article fontSize="small" /> Read Articles
              </li>

              <li className="flex items-center gap-2">
                <Comment fontSize="small" /> Comment System
              </li>

              <li className="flex items-center gap-2">
                <Person fontSize="small" /> User Profiles
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <Typography variant="h6" className="text-white mb-4">
              Quick Links
            </Typography>

            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="/articles" className="hover:text-white">
                  Articles
                </a>
              </li>
              <li>
                <a href="/profile" className="hover:text-white">
                  Profile
                </a>
              </li>

              <li>
                <a href="/login" className="hover:text-white">
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <Typography variant="h6" className="text-white mb-4">
              Follow Us
            </Typography>

            <div className="flex gap-4">
              <Facebook className="cursor-pointer hover:text-white" />
              <Twitter className="cursor-pointer hover:text-white" />
              <Instagram className="cursor-pointer hover:text-white" />
              <LinkedIn className="cursor-pointer hover:text-white" />
            </div>

            <p className="text-sm mt-4">
              Stay connected with the latest articles and updates.
            </p>
          </div>
        </div>

        <Divider className="bg-gray-700 my-6" />

        <div className="text-center text-sm">
          <Typography>
            © {new Date().getFullYear()} Articles Platform. All rights reserved.
          </Typography>

          <Typography className="text-gray-500 mt-1 text-xs">
            Built with React, Django and ❤️
          </Typography>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
