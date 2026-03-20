import React, { Component } from 'react'
import Newsitem from './Newsitem'
import '../App.css';
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";
export class News extends Component {
  constructor(props) {
    super(props)
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      totalResults: 0
    }
    this.fetchMoreData = this.fetchMoreData.bind(this);
    document.title = `${this.props.category}-Nexara`
  }
  async updateNews() {
    this.props.setProgress(10)
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=a39a75da7f2143958555eeed779c169c&page=${this.state.page}&pageSize=${this.props.pageSize}`
    this.setState({ loading: true })
    let data = await fetch(url);
    this.props.setProgress(30)
    let parsed_data = await data.json();
    this.props.setProgress(70)
    this.setState({
      articles: parsed_data.articles,
      totalResults: parsed_data.totalResults,
      loading: false
    })
    this.props.setProgress(100)
  }
  componentDidMount() {
    this.updateNews();
  }
  async fetchMoreData() {
    const Newpage = this.state.page + 1;
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=a39a75da7f2143958555eeed779c169c&page=${Newpage}&pageSize=${this.props.pageSize}`
    let data = await fetch(url);
    let parsed_data = await data.json();
    this.setState({
      articles: this.state.articles.concat(parsed_data.articles),
      totalResults: parsed_data.totalResults,
      page: Newpage
    })
  }
  render() {
    return (
      <>
        <h1 className='main-h1'>Nexara-Top Headlines from {this.props.category}</h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}

          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner />}
        >
          <div className='container'>
            <div className='row'>
              {this.state.articles.map((element) => {
                return <div className='col-md-4' key={element.url}>
                  <Newsitem title={element.title ? element.title : ""} descripition={element.description ? element.description : ""} imageUrl={element.urlToImage} newsurl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} /></div>
              })}
            </div>
          </div>
        </InfiniteScroll>
      </>
    )
  }
}

export default News
