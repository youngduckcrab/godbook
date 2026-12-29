---
title: 접선 보조정리
title_en: Segre's Lemma of Tangents
aliases: [세그레의 접선 보조정리, 오벌의 접선 보조정리, lemma of tangents, Segre's lemma of tangents]
kind: lemma
field: geometry
msc: ["51E21", "12E20"]
level: undergrad
summary: 유한체 위의 사영평면에서 오벌의 세 점과 그 점에서의 접선의 식 사이에는 곱의 등식이 성립한다. 0이 아닌 원소를 모두 곱하면 −1이라는 사실에서 나온다. 체의 원소의 개수가 짝수여도 된다.
proof: full
requires: [set-operations, injective-surjective-bijective, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, field, integral-domain, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, characteristic-of-a-ring, order-of-a-finite-field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, plane-algebraic-curve, arc-in-a-projective-plane, tangents-of-an-oval, conics-are-ovals]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "3절 The main theorem, Lemma 15와 그 증명, 식 (1)과 (2), p.9–10; Theorem 16의 증명, p.11"
    checked: original
    note: "출처의 진술은 오벌의 세 점이 이루는 삼각형과 세 접선이 이루는 삼각형에서 대응하는 꼭짓점을 이은 세 직선이 한 점에서 만난다는 것이고, 그 증명의 식 (2)가 k₁k₂k₃ = −1 이다. 이 항목의 (2)는 식 (2)를 a₁a₂a₃ = −1 로 적은 것이고 증명도 같은 셈이다. (3)은 이것을 좌표를 옮기지 않은 세 점에 대한 등식으로 바꾼 꼴이고, 이 꼴은 출처의 Lemma 15 에 적혀 있지 않다. p.11 에서 넷째 점에 대해 얻는 세 등식은 (3)의 특수한 경우와 같다. 출처는 q 가 홀수라고 가정한다. 이 항목은 (1)을 q 가 짝수일 때에도 증명해 그 가정을 없앤다. 출처는 0 이 아닌 원소의 곱이 −1 이라는 것을 곱셈군이 순환군이어서 위수가 2 인 원소가 하나라는 말로 보이고, 이 항목은 다항식 X^(q−1) − 1 의 인수분해로 보인다. 인쇄본의 식 (1)은 세 직선 L₁(k₂k₃), L₂(k₁k₃), L₃(k₁k₂)의 식을 적는데, 바로 앞에서 정한 점 s₁ = [k₃ : 1 : k₃k₂] 는 x₂ = k₂k₃x₃ 을 만족하지 않는 경우가 있다. 이 항목은 이 식을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 원소가 $q$개인 유한한 [[field|체]]라 하자. $k^{\times}$는 $k$의 $0$이 아닌 원소의 집합이고, 곱 $\prod_{x \in A}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. $\mathbb{P}^2(k)$의 점과 대표는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]], 오벌과 접선은 [[arc-in-a-projective-plane|유한 사영평면의 아크와 오벌]]의 것이다. 오벌의 점마다 접선은 정확히 하나이다([[tangents-of-an-oval|오벌의 접선과 중심점]]의 (1)). $e_1, e_2, e_3$은 $k^3$의 표준기저이다. 다음이 성립한다.

1. ($0$이 아닌 원소의 곱) $\prod_{x \in k^{\times}} x = -1$이다.
2. (좌표축의 세 점) $K$가 $\mathbb{P}^2(k)$의 오벌이고 $[e_1], [e_2], [e_3] \in K$라 하자. 그러면 $[e_1]$, $[e_2]$, $[e_3]$에서 $K$의 접선의 식이 차례로
   $$
   \begin{gathered}
   Y - a_1Z,\quad Z - a_2X, \\
   X - a_3Y
   \end{gathered}
   $$
   인 $a_1, a_2, a_3 \in k^{\times}$이 한 벌 있고, $a_1a_2a_3 = -1$이다.
3. (접선 보조정리) $K$가 $\mathbb{P}^2(k)$의 오벌이고 $P_1 = [p_1]$, $P_2 = [p_2]$, $P_3 = [p_3]$이 $K$의 서로 다른 세 점이며, $L_i$가 $P_i$에서 $K$의 접선의 식이라 하자($i = 1, 2, 3$). 그러면
   $$
   \begin{aligned}
   &L_1(p_2)\,L_2(p_3)\,L_3(p_1) \\
   &\quad = L_1(p_3)\,L_2(p_1)\,L_3(p_2)
   \end{aligned}
   $$
   이고, 여섯 값 $L_i(p_j)$($i \ne j$)는 모두 $0$이 아니다. 대표 $p_i$나 식 $L_i$를 $0$이 아닌 상수배로 바꾸면 양변에 같은 수가 곱해진다.
:::

:::english
Let $k$ be a finite field with $q$ elements, let $k^{\times}$ be its set of nonzero elements, and let $e_1, e_2, e_3$ be the standard basis of $k^3$. An oval has exactly one tangent at each of its points. The following hold.

1. (Product of the nonzero elements) $\prod_{x \in k^{\times}} x = -1$.
2. (Three coordinate points) Let $K$ be an oval of $\mathbb{P}^2(k)$ with $[e_1], [e_2], [e_3] \in K$. Then there is exactly one triple $a_1, a_2, a_3 \in k^{\times}$ such that the tangents of $K$ at $[e_1]$, $[e_2]$, $[e_3]$ have equations $Y - a_1Z$, $Z - a_2X$, $X - a_3Y$ respectively, and $a_1a_2a_3 = -1$.
3. (**Lemma of tangents**) Let $K$ be an oval of $\mathbb{P}^2(k)$, let $P_1 = [p_1]$, $P_2 = [p_2]$, $P_3 = [p_3]$ be three distinct points of $K$, and let $L_i$ be an equation of the tangent of $K$ at $P_i$ for $i = 1, 2, 3$. Then
   $$
   \begin{aligned}
   &L_1(p_2)\,L_2(p_3)\,L_3(p_1) \\
   &\quad = L_1(p_3)\,L_2(p_1)\,L_3(p_2),
   \end{aligned}
   $$
   and the six values $L_i(p_j)$ ($i \ne j$) are all nonzero. Replacing a representative $p_i$ or an equation $L_i$ by a nonzero scalar multiple multiplies both sides by the same number.
:::

## 직관

오벌의 정의에는 곱셈이 없습니다. 어느 세 점도 한 직선에 있지 않다는 조건뿐입니다. 이 보조정리는 그 조건에서 체의 곱셈에 관한 등식을 뽑아냅니다. 오벌이 어떤 식의 해집합이라고 가정하지 않았다는 데 주의하세요.

열쇠는 "빠짐없이 하나씩"입니다. 점 $[1 : 0 : 0]$을 지나는 직선은 $z = 0$과 $y = \lambda z$ 꼴의 $q$개입니다. 이 가운데 $z = 0$과 $y = 0$은 나머지 두 좌표점으로 가고, 남은 $\lambda \ne 0$인 $q - 1$개 가운데 하나가 접선이며 $q - 2$개가 오벌의 다른 점 $q - 2$개로 하나씩 갑니다. 그러니 기울기 $\lambda$를 모두 곱하면 $0$이 아닌 원소를 한 번씩 곱한 것이고, 그 값은 오벌이 무엇이든 $-1$입니다. 접선의 기울기 $a_1$은 나머지 점들의 기울기의 곱으로 정해집니다.

세 좌표점에서 이 일을 하면 나머지 점 $[c_1 : c_2 : c_3]$은 기울기 $c_2/c_3$, $c_3/c_1$, $c_1/c_2$를 남기고, 셋의 곱은 $1$입니다. 그래서 점들은 모두 지워지고 접선 셋의 관계 $a_1a_2a_3 = -1$만 남습니다.

## 증명

:::idea
좌표점을 지나는 직선의 기울기를 모두 곱하면 $-1$이다. 세 좌표점에서 얻은 세 등식을 곱하면 오벌의 나머지 점이 주는 인수가 지워진다. 일반적인 세 점은 사영변환으로 좌표점에 옮긴다.
:::

:::hint
$k^{\times}$의 원소는 모두 $X^{q-1} - 1$의 근입니다. 이 다항식의 상수항을 두 가지로 읽으세요.
:::

:::hint
$K$의 나머지 점 $[c_1 : c_2 : c_3]$에 $c_2c_3^{-1}$을 대응시키세요. 두 점이 같은 값을 가질 수 있습니까? $a_1$이 이 값으로 나올 수 있습니까?
:::

:::proof
**(1)의 증명.** [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $|k^{\times}| = q - 1 \ge 1$이고 모든 $a \in k^{\times}$에서 $a^{q-1} = 1$이다. [[polynomial-ring|다항식환]] $k[X]$에서
$$
G = \prod_{a \in k^{\times}} (X - a)
$$
라 하자. 유한집합 위의 곱의 (10)의 (i)에 의해 $G$는 차수가 $q - 1$인 모닉 다항식이고, (10)의 (ii)에 의해 모든 $a \in k^{\times}$에서 $G(a) = 0$이다. $X^{q-1} - 1$도 차수가 $q - 1$인 모닉 다항식이고 $k^{\times}$의 모든 원소에서 값이 $0$이다. 둘의 차는 $0$이거나 [[degree-of-a-polynomial|차수]]가 $q - 2$ 이하이고 $q - 1$개의 원소에서 값이 $0$이므로, [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $0$이다. 곧 $G = X^{q-1} - 1$이다. $0$을 [[evaluation-homomorphism|대입]]하면 유한집합 위의 곱의 (10)의 (ii)와 (4)에 의해
$$
\begin{aligned}
-1 &= G(0) = \prod_{a \in k^{\times}} (-a) \\
&= (-1)^{q-1} \prod_{a \in k^{\times}} a
\end{aligned}
$$
이다. $q$가 홀수이면 $(-1)^{q-1} = 1$이므로 (1)이 성립한다. $q$가 짝수이면 [[conics-are-ovals|이차곡선으로 된 오벌]]의 (1)에 의해 표수가 $2$이고 $-1 = 1$이므로 $(-1)^{q-1} = 1$이고, 역시 (1)이 성립한다.

**(2)의 증명.** [[lines-in-the-projective-plane|사영평면의 직선]]의 표기로 직선은 $0$이 아닌 식 $bX + cY + dZ$로 정해지고, 식은 상수배를 빼고 하나이다. $[e_1]$에서의 접선은 $[e_1]$을 지나므로 $X$의 계수가 $0$이고, $[e_2]$와 $[e_3]$을 지나지 않으므로 $Y$와 $Z$의 계수가 $0$이 아니다. 따라서 그 식은 $Y - a_1Z$이고 $a_1 \in k^{\times}$은 하나로 정해진다. 같은 까닭으로 $[e_2]$에서의 접선은 $[e_2]$를 지나고 $[e_3]$, $[e_1]$을 지나지 않으므로 식이 $Z - a_2X$이고, $[e_3]$에서의 접선은 $[e_3]$을 지나고 $[e_1]$, $[e_2]$를 지나지 않으므로 식이 $X - a_3Y$이다. $a_2, a_3 \in k^{\times}$도 하나로 정해진다.

$K' = K - \{[e_1], [e_2], [e_3]\}$이라 하자. $|K| = q + 1$이므로 $|K'| = q - 2$이다. $q = 2$이면 $K' = \emptyset$이다. $P = [c_1 : c_2 : c_3] \in K'$이면 $c_1, c_2, c_3$은 모두 $0$이 아니다. $c_1 = 0$이면 $K$의 서로 다른 세 점 $P$, $[e_2]$, $[e_3]$이 직선 $x = 0$ 위에 있고, $c_2 = 0$이면 $P$, $[e_1]$, $[e_3]$이 $y = 0$ 위에, $c_3 = 0$이면 $P$, $[e_1]$, $[e_2]$가 $z = 0$ 위에 있어 $K$가 아크라는 것에 어긋나기 때문이다. 그러므로
$$
\begin{gathered}
\lambda_1(P) = c_2c_3^{-1},\quad \lambda_2(P) = c_3c_1^{-1}, \\
\lambda_3(P) = c_1c_2^{-1}
\end{gathered}
$$
은 $k^{\times}$의 원소이다. 대표를 바꾸면 세 좌표에 같은 수가 곱해지므로 이 값은 대표와 무관하다. 또 $\lambda_1(P)\lambda_2(P)\lambda_3(P) = 1$이다.

$\lambda_1 : K' \to k^{\times}$은 단사이고 $a_1$을 값으로 갖지 않는다. $\lambda \in k^{\times}$이고 $\lambda_1(P) = \lambda$이면 $P$는 직선 $y = \lambda z$ 위에 있고, 이 직선은 $[e_1]$도 지난다. 서로 다른 $P, P' \in K'$에서 $\lambda_1(P) = \lambda_1(P')$이면 $K$의 서로 다른 세 점 $[e_1]$, $P$, $P'$이 한 직선 위에 있게 되어 모순이다. $\lambda_1(P) = a_1$이면 $[e_1]$에서의 접선이 $P$를 지나게 되어 모순이다. $k^{\times} - \{a_1\}$은 원소가 $q - 2$개이고 $\lambda_1$의 상은 이 집합의 원소가 $q - 2$개인 부분집합이므로([[image-of-finite-set|유한집합의 상]]의 2), [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 상은 $k^{\times} - \{a_1\}$ 전체이다. 유한집합 위의 곱의 (3)과 (6)의 (iii), 그리고 (1)에 의해
$$
a_1 \prod_{P \in K'} \lambda_1(P) = \prod_{x \in k^{\times}} x = -1
$$
이다. $[e_2]$에서는 $\lambda_2(P) = \lambda$인 $P$가 $[e_2]$를 지나는 직선 $z = \lambda x$ 위에 있고 접선은 $z = a_2x$이다. $[e_3]$에서는 $\lambda_3(P) = \lambda$인 $P$가 $[e_3]$을 지나는 직선 $x = \lambda y$ 위에 있고 접선은 $x = a_3y$이다. 따라서 $[e_1]$ 대신 $[e_2]$, $[e_3]$으로 같은 논증을 하면
$$
\begin{aligned}
a_2 \prod_{P \in K'} \lambda_2(P) &= -1, \\
a_3 \prod_{P \in K'} \lambda_3(P) &= -1
\end{aligned}
$$
이다. 세 등식을 곱하면 유한집합 위의 곱의 (4)에 의해
$$
\begin{aligned}
-1 &= a_1a_2a_3 \prod_{P \in K'} \lambda_1(P)\lambda_2(P)\lambda_3(P) \\
&= a_1a_2a_3
\end{aligned}
$$
이다.

**(3)의 증명.** $i \ne j$이면 $P_i$에서의 접선은 $P_j$를 지나지 않으므로 $L_i(p_j) \ne 0$이다. $K$가 아크이므로 $P_1$, $P_2$, $P_3$은 한 직선 위에 있지 않다. [[projective-transformation|사영변환]]의 (4)의 (i)에 의해 열이 차례로 $p_1$, $p_2$, $p_3$인 행렬 $M$은 가역이고 $Me_i = p_i$이다. $K_0 = M^{-1}K$는 아크와 오벌의 (5)에 의해 오벌이고 $[e_1]$, $[e_2]$, $[e_3]$을 포함하며, $[e_i]$에서 $K_0$의 접선은 $P_i$에서 $K$의 접선을 $M^{-1}$로 옮긴 것이다. 대수곡선의 (6)에 의해 그 식은 $L_i \circ M$이다. (2)를 $K_0$에 쓰면 $u_1, u_2, u_3 \in k^{\times}$이 있어
$$
\begin{aligned}
L_1 \circ M &= u_1(Y - a_1Z), \\
L_2 \circ M &= u_2(Z - a_2X), \\
L_3 \circ M &= u_3(X - a_3Y)
\end{aligned}
$$
이고 $a_1a_2a_3 = -1$이다. [[homogenization|동차화]]의 (7)의 (i)에 의해 $L_i(p_j) = L_i(Me_j) = (L_i \circ M)(e_j)$이므로
$$
\begin{aligned}
&L_1(p_2)L_2(p_3)L_3(p_1) = u_1u_2u_3, \\
&L_1(p_3)L_2(p_1)L_3(p_2) \\
&\quad = (-u_1a_1)(-u_2a_2)(-u_3a_3) \\
&\quad = -u_1u_2u_3\,a_1a_2a_3 = u_1u_2u_3
\end{aligned}
$$
이다. $L_i$는 $1$차 동차다항식이므로, $L_i$나 $p_j$를 $c \in k^{\times}$배 하면 $L_i(p_j)$도 $c$배가 된다. 양변에는 $L_1$, $L_2$, $L_3$과 $p_1$, $p_2$, $p_3$이 저마다 한 번씩 나오므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[원소가 일곱 개인 체의 XZ − Y²]
$k = \mathbb{Z}_7$에서 $C_0 = XZ - Y^2$ 위의 세 점의 대표를 $p_1 = (1, 0, 0)$, $p_2 = (1, 1, 1)$, $p_3 = (1, 3, 2)$로 잡읍시다. $3^2 = 9 = 2$이므로 셋째 점도 곡선 위에 있습니다. $(x, y, z)$에서의 접선의 식은 $zX - 2yY + xZ$이므로 $L_1 = Z$, $L_2 = X - 2Y + Z$, $L_3 = 2X - 6Y + Z = 2X + Y + Z$입니다. 왼쪽은
$$
\begin{aligned}
&L_1(p_2)L_2(p_3)L_3(p_1) \\
&\quad = 1 \cdot (-3) \cdot 2 = -6 = 1
\end{aligned}
$$
이고 오른쪽은
$$
\begin{aligned}
&L_1(p_3)L_2(p_1)L_3(p_2) \\
&\quad = 2 \cdot 1 \cdot 4 = 8 = 1
\end{aligned}
$$
입니다.
:::

:::example[원소가 두 개나 세 개인 체에서 읽은 (2)]
$k = \mathbb{Z}_2$이면 $K' = \emptyset$이고 $k^{\times} = \{1\}$이므로 $a_1 = a_2 = a_3 = 1$입니다. 곱은 $1 = -1$입니다. $k = \mathbb{Z}_3$이면 $K'$의 점은 하나이고, 이것을 $[1 : c : d]$라 하면 $a_1 = -d/c$, $a_2 = -1/d$, $a_3 = -c$입니다. $0$이 아닌 원소가 $1$과 $-1$뿐이므로 $a_1$은 $c/d$가 아닌 쪽이고, $d/c = c/d$입니다. 곱하면 $-1$입니다.
:::

:::counterexample[오벌이 아닌 아크의 접선]
점이 $q + 1$개보다 적은 아크에서는 등식이 깨질 수 있습니다. $\mathbb{P}^2(\mathbb{Z}_5)$에서 아크 $\{[1 : 0 : 0], [0 : 1 : 0], [0 : 0 : 1]\}$만 보면 점마다 접선이 $5 + 2 - 3 = 4$개이고, $a_1, a_2, a_3$이 $0$이 아니면 $Y - a_1Z$, $Z - a_2X$, $X - a_3Y$가 모두 접선의 식입니다. $a_1 = a_2 = a_3 = 1$로 고르면 곱이 $1 \ne -1$이고, (3)의 왼쪽은 $1$, 오른쪽은 $-1$입니다. (2)의 증명에서 기울기가 $k^{\times}$을 빠짐없이 채운다는 단계가 $q + 1$개라는 가정을 씁니다.
:::

## 확인 질문

:::check[$\mathbb{P}^2(\mathbb{Z}_{11})$의 오벌이 세 좌표점을 지나고 앞의 두 점에서의 접선이 $y = 2z$, $z = 3x$입니다. $[0 : 0 : 1]$에서의 접선은 무엇입니까?]
$a_1 = 2$, $a_2 = 3$이고 $a_1a_2a_3 = -1$이므로 $6a_3 = -1 = 10$입니다. $6 \cdot 9 = 54 = 10$이므로 $a_3 = 9$이고, 접선은 $x = 9y$입니다. 나머지 아홉 점이 무엇인지는 알 필요가 없습니다.
:::

:::check[원소가 네 개인 체에서 $0$이 아닌 원소의 곱을 직접 구해 (1)과 비교하세요.]
$k^{\times} = \{1, \omega, \omega + 1\}$이고 $\omega^2 = \omega + 1$이면 $\omega(\omega + 1) = \omega^2 + \omega = 1$이므로 곱은 $1$입니다. $1 + 1 = 0$이므로 $1 = -1$이고 (1)과 맞습니다.
:::
