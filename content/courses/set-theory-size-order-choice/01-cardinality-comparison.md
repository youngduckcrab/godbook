---
title: 크기의 비교와 칸토어–베른슈타인 정리
summary: 수학의 언어에서 정의한 크기의 비교가 반사적이고 추이적이며 부분집합과 크기가 같은 집합에 대해 어떻게 움직이는지 증명하고, 함수에 대해 닫힌 가장 작은 부분집합을 정의한 뒤 그것으로 칸토어–베른슈타인 정리와 그 따름을 증명한다. 곱집합·함수 집합·멱집합의 크기 비교와 단사·전사의 관계를 정리하고, 실수 전체와 자연수의 멱집합이 같은 크기임을 보인다.
concepts:
  - properties-of-cardinality-comparison
  - closure-under-a-function
  - cantor-bernstein-theorem
  - consequences-of-cantor-bernstein
  - cardinality-of-products-and-function-sets
  - injections-and-surjections-compared
  - cantor-bernstein-examples
  - reals-and-power-set-of-naturals
---

"수학의 언어" 8단원은 두 집합의 크기를 함수로 비교했습니다. $A$에서 $B$로의 단사가 있으면 $|A| \le |B|$, 전단사가 있으면 $|A| = |B|$입니다. 이 단원은 이 비교가 수의 대소처럼 움직이는지를 하나씩 따집니다. [[properties-of-cardinality-comparison|크기 비교의 성질]]은 반사, 추이, 부분집합의 크기, 크기가 같은 집합으로 바꾸어 넣기처럼 단사를 잇기만 하면 되는 성질을 모읍니다.

수의 부등식에서는 $a \le b$와 $b \le a$에서 $a = b$가 나옵니다. 크기 비교에서 같은 것을 말하는 것이 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]입니다. 두 단사를 합성하면 $A$에서 $A$로 돌아오는 단사가 될 뿐이므로, 증명에는 정의역을 둘로 나누는 집합이 필요합니다. 그 집합을 만드는 도구가 [[closure-under-a-function|함수에 대해 닫힌 가장 작은 부분집합]]입니다. 어떤 집합을 포함하고 함수를 적용해도 밖으로 나가지 않는 집합 가운데 가장 작은 것으로, 교집합 하나로 정의됩니다.

[[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]은 이 정리로 엄격한 비교 $|A| < |B|$를 다시 읽습니다. $|A| < |B|$는 "$A$는 $B$에 단사로 들어가지만 $B$는 $A$에 단사로 들어가지 않는다"와 같고, 이 덕분에 엄격한 비교가 추이적이 되며 집합과 그 멱집합, 멱집합의 멱집합의 크기가 차례로 엄격히 커집니다.

[[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]는 크기가 크지 않거나 같은 집합으로 바꾸어 넣어도 곱집합, 함수 전체의 집합 $B^A$, 멱집합의 크기 비교가 유지된다는 것을 모읍니다. 정의역을 키울 때만은 공역이 공집합이 아니어야 합니다. [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]는 공집합이 아닌 집합으로의 단사가 반대 방향의 전사를 준다는 것과, 자연수의 부분집합에서 오는 전사는 가장 작은 번호로 되돌려 단사를 준다는 것을 보입니다. 일반적인 전사에서 단사를 얻는 문제는 이 단원에서 다루지 않습니다.

칸토어–베른슈타인 정리의 쓸모는 전단사를 직접 적기 어려운 곳에서 드러납니다. [[cantor-bernstein-examples|칸토어–베른슈타인 정리의 예]]는 닫힌구간 $[0, 1]$과 실수 전체처럼 양쪽 단사는 쉽지만 전단사는 궁리가 필요한 세 쌍을 다룹니다. 단원의 끝 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]는 실수를 그보다 작은 유리수들의 번호로, 자연수의 부분집합을 밑 3인 급수의 합으로 보내는 두 단사로 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$을 증명합니다. 소수 전개를 쓰지 않으므로 실수가 비가산이라는 것도 받아들이는 사실 없이 따릅니다.
