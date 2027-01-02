---
title: 식과 회로의 간소화
summary: 같은 불 함수를 나타내는 곱의 합 가운데 가장 싼 것을 찾는다. 무엇을 세어 싸다고 하는지를 정하고, 주항을 모두 구해 그 가운데에서 고르는 콰인–매클러스키 방법과 카르노 맵이 옳음을 증명한다.
concepts:
  - boolean-term-and-implicant
  - prime-implicant
  - minimal-sum-of-products
  - minimal-expressions-use-prime-implicants
  - quine-mccluskey-method
  - essential-prime-implicant
  - karnaugh-map
  - circuit-simplification-examples
---

불 함수는 값이 $1$인 점을 하나씩 적는 것만으로도 식이 됩니다. 그러나 그렇게 얻은 식은 깁니다. 회로로 만들면 부품이 많이 듭니다. 이 단원은 같은 함수를 더 짧게 적는 방법과, 더 줄일 수 없다는 것을 확인하는 방법을 다룹니다.

먼저 [[boolean-term-and-implicant|곱항]]을 $0$, $1$, ∗의 열로 적습니다. 그러면 식을 줄이는 일이 한 자리만 다른 두 열을 합치는 일이 됩니다. 글자를 더 지울 수 없을 때까지 줄인 항이 [[prime-implicant|주항]]입니다. 그다음에 "가장 짧다"는 말의 뜻을 정합니다. [[minimal-sum-of-products|최소식]]은 곱의 합으로 쓴 식들 사이에서, 항의 수를 먼저 세고 글자 수를 다음에 세어 가장 작은 것입니다. 무엇을 세는지가 바뀌면 답도 바뀔 수 있으므로 이 약속을 늘 함께 적습니다.

[[minimal-expressions-use-prime-implicants|최소식은 주항으로만 이루어진다]]는 정리가 단원의 가운데에 있습니다. 덕분에 할 일이 둘로 나뉩니다. [[quine-mccluskey-method|콰인–매클러스키 방법]]은 주항을 빠짐없이 구한 뒤 그 가운데에서 고릅니다. 고를 때는 [[essential-prime-implicant|꼭 필요한 주항]]을 먼저 넣으면 남는 일이 줄어듭니다. 변수가 셋이나 넷이면 [[karnaugh-map|카르노 맵]]으로 같은 일을 눈으로 할 수 있습니다.

마지막의 [[circuit-simplification-examples|예]]에서는 이진수를 더하는 회로를 다룹니다. 여기서 최소식의 한계도 드러납니다. 괄호로 묶거나 중간 결과를 함께 쓰는 것까지 허락하면 최소식보다 작은 회로를 만들 수 있습니다.
