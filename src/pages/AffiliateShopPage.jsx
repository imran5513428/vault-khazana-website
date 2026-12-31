  const marketProducts = useMemo(
    () => getAffiliateProductsByMarket(market),
    [market]
  );

  const categories = useMemo(
    () => getAffiliateCategoriesFromProducts(marketProducts),
    [marketProducts]
  );

  const products = useMemo(() => {
    let result = marketProducts;

    if (category !== 'all') {
      result = result.filter(
        (product) => product.categoryId === category
      );
    }

    const term = search.trim().toLowerCase();

    if (term) {
      result = result.filter((product) =>
        [
          product.name,
          product.description,
          product.retailer,
          product.categoryName,
          product.subcategory
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    return [...result].sort(
      (a, b) =>
        Number(b.featured === true) -
        Number(a.featured === true)
    );
  }, [marketProducts, category, search]);