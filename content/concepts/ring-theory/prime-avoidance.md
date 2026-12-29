---
title: 소 아이디얼 회피
title_en: Prime Avoidance
aliases: [소 아이디얼 회피 보조정리, prime avoidance lemma]
kind: theorem
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: "아이디얼 J 가 유한 개의 아이디얼의 합집합에 포함되고 그 가운데 소 아이디얼이 아닌 것이 많아야 둘이면, J 는 그 하나에 포함된다. 소 아이디얼이 아닌 것이 셋이면 거짓일 수 있다."
requires: [set, set-operations, mathematical-induction, ring, ideal, maximal-and-prime-ideals, product-of-finitely-many-ideals, integers-modulo-n, polynomial-ring-in-several-variables, quotient-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Miscellany 절, lemma-silly(태그 00DS), algebra.tex:2570–2601"
    checked: original
    note: "(1)의 진술과 증명은 출처와 같은 줄거리이다. 출처는 r ≥ 3 에서 'We may also assume there are no inclusions among the I_i' 라고만 적는다. 이 항목은 포함관계가 있을 때 하나를 빼도 가정이 유지되고 결론이 옮겨 온다는 것을 적는다. (2)는 (1)의 대우이다. (3)의 예는 출처의 이 보조정리에 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. [[ideal|아이디얼]]은 그 항목의 것이고, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. $r$이 자연수이고 $J$, $I_1, \dots, I_r$이 $R$의 아이디얼이며, $I_i$가 소 아이디얼이 아닌 번호 $i \in \{1, \dots, r\}$는 많아야 둘이라 하자.

1. 모든 $i \in \{1, \dots, r\}$에서 $J \subseteq I_i$가 아니면, 어느 $I_i$에도 속하지 않는 $x \in J$가 있다.
2. 따라서 $J \subseteq I_1 \cup I_2 \cup \cdots \cup I_r$이면 $J \subseteq I_i$인 $i$가 있다.
3. (가정이 필요하다) 소 아이디얼이 아닌 것이 셋이면 (2)는 거짓일 수 있다. 환 $B = \mathbb{Z}_2[X_1, X_2]$의 아이디얼 $L = X_1^2B + X_1X_2B + X_2^2B$에 대하여 $R = B/L$로 두고 $x = X_1 + L$, $y = X_2 + L$, $J = xR + yR$이라 하자. 그러면 $J = \{0, x, y, x + y\}$이고, $xR$, $yR$, $(x + y)R$은 모두 $J$와 다르며 $J = xR \cup yR \cup (x + y)R$이다.
:::

:::english
Let $R$ be a commutative ring with identity. Let $r$ be a positive integer and $J$, $I_1, \dots, I_r$ ideals of $R$ such that $I_i$ fails to be a prime ideal for at most two indices $i \in \{1, \dots, r\}$.

1. If $J \subseteq I_i$ holds for no $i \in \{1, \dots, r\}$, then there is $x \in J$ belonging to none of the $I_i$.
2. Hence if $J \subseteq I_1 \cup I_2 \cup \cdots \cup I_r$, then $J \subseteq I_i$ for some $i$.
3. (The hypothesis is needed) If three of the ideals are not prime, (2) can fail. For the ideal $L = X_1^2B + X_1X_2B + X_2^2B$ of the ring $B = \mathbb{Z}_2[X_1, X_2]$ let $R = B/L$, $x = X_1 + L$, $y = X_2 + L$ and $J = xR + yR$. Then $J = \{0, x, y, x + y\}$, each of $xR$, $yR$, $(x + y)R$ is different from $J$, and $J = xR \cup yR \cup (x + y)R$.
:::

## 직관

울타리 $I_1, \dots, I_r$이 있고, 땅 $J$가 어느 울타리 하나에도 다 들어가지 않는다고 합시다. 그러면 $J$에 모든 울타리의 바깥에 있는 점이 있겠는가 하는 물음입니다. 보통의 집합이라면 그렇지 않습니다. $J$를 셋으로 쪼개 울타리를 하나씩 치면 되기 때문입니다. 아이디얼은 덧셈과 곱셈에 닫혀 있어서 그런 일이 잘 일어나지 않습니다.

울타리가 둘이면 덧셈만으로 충분합니다. $x$는 첫째 울타리 밖, $y$는 둘째 울타리 밖에 있는데 둘 다 다른 쪽 안에 있다면, $x + y$는 양쪽의 밖에 있습니다. 울타리가 셋 이상이면 "마지막 울타리 밖이면서 나머지 울타리에는 모두 드는" 원소 $y$가 필요하고, 이것은 나머지 울타리의 원소를 곱해서 만듭니다. 곱이 마지막 울타리 밖에 남으려면 마지막 울타리가 소 아이디얼이어야 합니다.

나중에는 "주어진 유한 개의 소 아이디얼을 모두 피하는 원소를 하나 고르자"는 꼴로 쓰입니다. $J$가 그 소 아이디얼 어느 것에도 포함되지 않는다는 것만 확인하면 됩니다.

## 증명

:::idea
$r$에 관한 귀납법이다. $r \ge 3$이면 소 아이디얼인 $I_r$ 하나를 떼어 두고, 나머지를 피하는 $x$와, 나머지에는 모두 들고 $I_r$에는 들지 않는 $y$를 더한다.
:::

:::hint
$r = 2$일 때 $x \in J - I_1$, $y \in J - I_2$를 잡고 $x$, $y$, $x + y$를 보라.
:::

:::hint
$JI_1 \cdots I_{r-1} \subseteq I_r$이고 $I_r$이 소 아이디얼이면 무엇이 나오는가?
:::

:::proof
**1.** $r$에 관한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $r = 1$이면 $J \subseteq I_1$이 아니라는 것이 결론이다. $r = 2$라 하자. $x \in J$, $x \notin I_1$인 $x$와 $y \in J$, $y \notin I_2$인 $y$를 잡는다. $x \notin I_2$이면 $x$가, $y \notin I_1$이면 $y$가 원하는 원소이다. $x \in I_2$이고 $y \in I_1$이면 $x + y \in J$이고, $x + y \in I_1$이라면 $x = (x + y) - y \in I_1$이 되고 $x + y \in I_2$라면 $y = (x + y) - x \in I_2$가 되므로 $x + y$는 $I_1$에도 $I_2$에도 속하지 않는다.

$r \ge 3$이고 $r - 1$개의 아이디얼에서 (1)이 성립한다고 하자. 서로 다른 번호 $i$, $j$에서 $I_i \subseteq I_j$이면, $I_i$를 뺀 $r - 1$개의 아이디얼도 소 아이디얼이 아닌 것이 많아야 둘이므로, 귀납법의 가정에 의해 이들 어느 것에도 속하지 않는 $x \in J$가 있다. $x \notin I_j$이므로 $x \notin I_i$이고 $x$가 원하는 원소이다.

이제 서로 다른 $i$, $j$에서 $I_i \subseteq I_j$가 아니라고 하자. $r \ge 3$이므로 소 아이디얼인 것이 적어도 하나 있고, 번호를 바꾸어 $I_r$이 소 아이디얼이라 해도 된다. 귀납법의 가정에 의해 $I_1, \dots, I_{r-1}$ 어느 것에도 속하지 않는 $x \in J$가 있다. $x \notin I_r$이면 끝난다. $x \in I_r$이라 하자. $J \subseteq I_r$이 아니고 $i \le r - 1$이면 $I_i \subseteq I_r$이 아니므로, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (9)에 의해 $JI_1 \cdots I_{r-1} \subseteq I_r$이 아니다. 따라서 $y \in JI_1 \cdots I_{r-1}$이고 $y \notin I_r$인 $y$가 있다. 그 (6)의 (ii)에 의해 $y \in J$이고, $i \le r - 1$이면 $y \in I_i$이다. $x + y \in J$이다. $i \le r - 1$이면 $y \in I_i$이고 $x \notin I_i$이므로 $x + y \notin I_i$이고, $x \in I_r$이고 $y \notin I_r$이므로 $x + y \notin I_r$이다.

**2.** (1)의 대우이다.

**3.** $\mathbb{Z}_2$의 원소는 $[0]$, $[1]$뿐이고 $R$에서 $x^2 = xy = y^2 = 0$이다. [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (5)의 (ii)에 의해 $R$의 원소는 모두 $a + bx + cy$($a, b, c \in \mathbb{Z}_2$) 꼴이다. $L$의 원소는 $X_1^2$, $X_1X_2$, $X_2^2$의 배수의 합이므로 그 (4)의 (iv)에 의해 $1$, $X_1$, $X_2$의 계수가 모두 $0$이다. 따라서 $a + bx + cy = 0$인 것은 정확히 $a = b = c = 0$일 때이다. $(a + bx + cy)x = ax$, $(a + bx + cy)y = ay$이므로 $xR = \{0, x\}$, $yR = \{0, y\}$이고 $(x + y)R = \{0, x + y\}$이다. $J = xR + yR = \{0, x, y, x + y\}$이고 이 네 원소는 서로 다르다. 따라서 세 아이디얼은 모두 $J$와 다르고 합집합은 $J$이다. $J \subseteq I_i$인 $i$가 없으므로 (2)의 결론이 성립하지 않는다.
:::

## 예시와 반례

:::example[정수의 환에서 세 소수를 피하기]
$R = \mathbb{Z}$, $J = 7\mathbb{Z}$이고 $I_1 = 2\mathbb{Z}$, $I_2 = 3\mathbb{Z}$, $I_3 = 5\mathbb{Z}$라 합시다. $7$은 $2$, $3$, $5$로 나누어떨어지지 않으므로 $J$는 어느 것에도 포함되지 않고, 이 경우에는 $7$ 자신이 셋을 모두 피합니다. 증명의 방법으로 찾아도 됩니다. $x = 35$는 $2\mathbb{Z}$와 $3\mathbb{Z}$를 피하지만 $5\mathbb{Z}$에 들고, $y = 42$는 $2\mathbb{Z}$와 $3\mathbb{Z}$에 들지만 $5\mathbb{Z}$를 피합니다. $x + y = 77$은 셋을 모두 피하는 $7$의 배수입니다.
:::

:::example[(3)의 세 아이디얼은 소 아이디얼이 아니다]
(3)의 $R$에서 $y^2 = 0 \in xR$이지만 $y \notin xR$이므로 $xR$은 소 아이디얼이 아닙니다. $x^2 = 0$이 $yR$과 $(x + y)R$에 들고 $x$는 두 아이디얼에 들지 않으므로 나머지 둘도 소 아이디얼이 아닙니다. 셋 가운데 하나라도 소 아이디얼이면 (2)가 적용되어 이런 일이 일어나지 않습니다.
:::

:::counterexample[아이디얼이 아닌 부분집합]
$\mathbb{Z}$의 부분집합 $T = \{2, 3\}$은 $2\mathbb{Z} \cup 3\mathbb{Z}$에 포함되지만 $2\mathbb{Z}$에도 $3\mathbb{Z}$에도 포함되지 않습니다. $J$가 아이디얼이라는 가정은 $r = 2$에서도 필요합니다. $2 + 3 = 5$가 $T$에 있었다면 $5$가 두 아이디얼을 모두 피했을 것입니다.
:::

## 확인 질문

:::check[r = 2 일 때는 왜 소 아이디얼이라는 가정이 전혀 필요 없는가?]
$x + y$를 만드는 데 덧셈과 뺄셈만 쓰기 때문입니다. $r = 2$의 결론은 군이 두 부분군의 합집합일 수 있는 것은 하나가 전체일 때뿐이라는 사실과 같은 모양입니다.
:::

:::check[아이디얼이 무한히 많으면 어떻게 되는가?]
(2)는 거짓일 수 있습니다. $R = \mathbb{Q}[X_1, X_2]$이고 $J = X_1R + X_2R$이라 합시다. $R$은 유일 인수분해 정역이므로 기약원 $f$마다 $fR$은 소 아이디얼이고, $J$의 $0$이 아닌 원소는 가역원이 아니므로 어떤 기약원 $f$로 나누어져 $fR$에 듭니다. 따라서 $J$는 기약원 $f$에 대한 $fR$ 전체의 합집합에 포함됩니다. 그러나 $X_1$과 $X_2$를 함께 나누는 기약원은 없으므로 $J$는 어느 $fR$에도 포함되지 않습니다.
:::
