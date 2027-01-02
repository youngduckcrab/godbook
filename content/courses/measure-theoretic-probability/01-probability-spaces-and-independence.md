---
title: 확률공간과 독립
summary: 전체의 측도가 1인 측도공간에서 확률변수, 기댓값, 두 가지 수렴과 분포를 정하고, 독립을 σ-대수의 말로 세운다. π-λ 정리로 분포와 독립을 적은 집합에서 확인하는 법을 얻고, 둘째 보렐–칸텔리 보조정리와 콜모고로프의 0–1 법칙을 증명한다.
concepts:
  - probability-space
  - pi-lambda-theorem
  - law-of-a-random-variable
  - independence-of-sigma-algebras
  - expectation-of-independent-products
  - second-borel-cantelli-lemma
  - approximation-by-a-generating-algebra
  - kolmogorov-zero-one-law
  - lp-seminorm-on-a-probability-space
---

이산 확률에서는 점마다 확률을 주고 더했습니다. 점이 가산 개를 넘으면 그 방법은 통하지 않습니다. 여기서는 [[probability-space|확률공간]]을 전체의 측도가 $1$인 측도공간으로 정하고, 확률변수를 가측함수로, 기댓값을 적분으로 읽습니다. 이산 확률공간은 그 특별한 경우이고, 거기서 쓰던 기댓값과 분산은 그대로 남습니다. 거의 확실한 수렴과 확률수렴도 이 항목에서 정하고, 둘 사이를 부분수열로 오가는 법을 증명합니다.

새 틀에서는 사건이 너무 많아 하나씩 확인할 수 없습니다. [[pi-lambda-theorem|π-λ 정리]]가 그 일을 맡습니다. 두 확률이 같은지 보려면 교집합에 닫힌 생성 집합족에서만 보면 됩니다. 이것으로 [[law-of-a-random-variable|확률변수의 분포]]가 분포함수 하나로 정해진다는 것을 얻고, [[independence-of-sigma-algebras|σ-대수의 독립]]도 분포함수의 곱으로 판정합니다. 독립인 것들을 무리로 묶어도 독립이라는 사실은 무리에 번호가 끝없이 많을 때에도 성립합니다.

독립은 곧바로 계산에 쓰입니다. [[expectation-of-independent-products|곱의 기댓값]]은 기댓값의 곱이 되고, 쌍마다 상관없는 것들의 합의 분산은 분산의 합이 됩니다. 여기에 체비쇼프 부등식을 더하면 [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]가 나옵니다. 묶기에서는 [[kolmogorov-zero-one-law|콜모고로프의 0–1 법칙]]이 나옵니다. 처음 유한 개를 버려도 정해지는 사건의 확률은 $0$이나 $1$입니다.

나머지 두 항목은 어림하는 도구입니다. [[approximation-by-a-generating-algebra|생성하는 집합대수로 어림하기]]는 커지는 σ-대수의 열이 생성한 σ-대수의 사건을 그 가운데 하나의 사건으로 어림하게 해 줍니다. [[lp-seminorm-on-a-probability-space|Lᵖ 반노름]]은 확률변수 사이의 거리를 재고, 서로 가까워지는 열에 극한이 있다는 것을 보장합니다.
