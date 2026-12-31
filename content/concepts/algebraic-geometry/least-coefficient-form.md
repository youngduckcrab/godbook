---
title: 최소 계수 꼴과 뉴턴 다각형
title_en: Least-Coefficient Form and the Newton Polygon
aliases: [최소 계수 다항식, 뉴턴 다각형의 아래 경계, least-coefficient polynomial, Newton polygon]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "52B20"]
level: undergrad
summary: 같은 함수를 주는 한 변수 열대 다항식 가운데 계수가 가장 작은 것이 하나 있다. 이웃한 최소 계수의 차가 열대 근이고, 최소 계수를 이은 꺾인 선이 뉴턴 다각형의 아래 경계이며 그 기울기는 열대 근의 부호를 바꾼 것이다.
requires: [tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, order-properties-of-reals, upper-bound-and-supremum, maximum-of-finite-set, finite-sum-of-reals]
proof: full
sources:
  - ref: grigg-manwaring-tropical-algebra
    loc: "Definition 2.1, p.2, Lemma 2.2, p.3, 3 절, Definition 3.1 과 Lemma 3.2, 3.3 과 식 (1), p.3–5, Lemma 3.4, p.5–6"
    checked: original
    note: "출처는 계수를 줄이면 함수가 달라지는 계수를 least coefficient 라 하고, 식 (1)로 최소 계수 다항식을 만들며, 이웃한 계수의 차가 늘어선다는 판정을 Lemma 3.4 에 둔다. (1)의 (i)에 해당하는, 최소 계수인 것과 그 항이 어느 점에서 최솟값을 주는 것이 같다는 판정은 Lemma 2.2 이다. 이 항목은 최소 계수를 F(x) − ix 의 최댓값으로 정한다. 식 (1)에서 가운데 계수를 따로 적은 부분은 이 항목의 (3)에서 두 지수가 같은 경우에 들어 있다."
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.2 절, Proposition 2.7 과 Theorem 2.8, p.7, Proposition 2.10, p.8, Figure 1 과 그 설명, p.9"
    checked: original
    note: "출처는 최소 계수에 해당하는 수를 함수에서 지수와 변수의 곱을 뺀 것의 상한으로 적고, 그것이 같은 함수를 주는 다항식 가운데 가장 작은 것이며 계수를 볼록하게 만든 것의 값이라고 적는다. 이 항목은 상한이 어느 점에서 나오는지도 보인다. (2)의 차의 식은 Theorem 2.8 의 식 (6)이고, 근이 볼록한 꺾은선의 기울기의 부호를 바꾼 것이며 중복도가 그 기울기인 구간의 길이라는 (4)는 Proposition 2.10 이다. 예시 '뉴턴 다각형의 기울기'는 삼차식 하나의 꺾은선과 그래프를 나란히 그린 Figure 1 과 같은 발상이다."
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "Example 2.1.3, p.4"
    checked: original
    note: "출처는 한 변수 다항식의 계수의 값매김으로 그린 뉴턴 다각형의 기울기의 부호를 바꾼 것이 근의 값매김이라는 고전 사실을 적는다. 이 항목은 열대 다항식만 다룬다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$F$는 지수 집합이 $A$, 계수가 $(c_i)_{i \in A}$인 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]이고 $m = \min A$, $n = \max A$이다. $r_1 \le \cdots \le r_{n-m}$은 $F$의 열대 근을 중복도만큼 되풀이해 적은, [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 열이다. $m \le i \le n$인 정수 $i$마다
$$
b_i = \max_{x \in \mathbb{R}}\,(F(x) - ix)
$$
로 둔다. 아래 (1)의 (i)에 의해 이 최댓값이 있다. 지수 집합이 $\{i \in \mathbb{Z} : m \le i \le n\}$이고 계수가 $(b_i)$인 열대 다항식을 $F$의 **최소 계수 꼴**(least-coefficient form)이라 한다. 다음이 성립한다.

1. (최소 계수)
   - (i) $m \le i \le n$인 정수 $i$마다 $i_-(x) \le i \le i_+(x)$인 실수 $x$가 있고, 그런 $x$ 어느 것에서나 $F(x) - ix$는 가장 큰 값 $b_i$이다.
   - (ii) 모든 $i \in A$에서 $b_i \le c_i$이고, $b_m = c_m$, $b_n = c_n$이다.
   - (iii) $F$와 최소 계수 꼴은 함수로서 같다.
   - (iv) 지수 집합이 $A'$, 계수가 $(c'_i)$인 열대 다항식이 $F$와 함수로서 같으면, $\min A' = m$, $\max A' = n$이고 모든 $i \in A'$에서 $b_i \le c'_i$이다.
2. (차는 열대 근) $m \le i \le n$이면 $b_i = c_n + \sum_{j=1}^{n-i} r_j$이다. 따라서 $m < i \le n$이면 $b_{i-1} - b_i = r_{n-i+1}$이고, $m < i < n$이면 $2b_i \le b_{i-1} + b_{i+1}$이다.
3. (계수로 구하는 식) $m \le i \le n$이라 하자. $p \le i \le q$인 $p, q \in A$에 대하여, $p < q$이면
   $$
   e_i(p, q) = \frac{(q - i)c_p + (i - p)c_q}{q - p}
   $$
   로, $p = q = i$이면 $e_i(p, q) = c_i$로 둔다. 그러면 $b_i$는 이런 $p$, $q$ 전체에 걸친 $e_i(p, q)$의 최솟값이다.
4. (**뉴턴 다각형**) $m < n$이라 하자. 평면의 점 $(m, b_m), (m + 1, b_{m+1}), \dots, (n, b_n)$을 차례로 선분으로 이은 꺾인 선을 $F$의 뉴턴 다각형(Newton polygon)의 **아래 경계**라 한다. $m < i \le n$일 때 $(i - 1, b_{i-1})$과 $(i, b_i)$를 잇는 선분의 기울기는 $-r_{n-i+1}$이고, 기울기는 왼쪽에서 오른쪽으로 가며 줄어들지 않는다. 실수 $\rho$가 $F$의 열대 근인 것은 정확히 $-\rho$가 이 선분들 가운데 하나의 기울기일 때이고, 기울기가 $-\rho$인 선분의 개수가 $\rho$의 중복도이다.
:::

:::english
$F$ is a tropical polynomial in one variable with exponent set $A$ and coefficients $(c_i)_{i \in A}$, and $m = \min A$, $n = \max A$. $r_1 \le \cdots \le r_{n-m}$ is the sequence of the fundamental theorem of tropical algebra, in which the tropical roots of $F$ are repeated according to multiplicity. For each integer $i$ with $m \le i \le n$ put
$$
b_i = \max_{x \in \mathbb{R}}\,(F(x) - ix).
$$
This maximum exists by (1)(i) below. The tropical polynomial with exponent set $\{i \in \mathbb{Z} : m \le i \le n\}$ and coefficients $(b_i)$ is called the **least-coefficient form** of $F$. The following hold.

1. (Least coefficients)
   - (i) For each integer $i$ with $m \le i \le n$ there is a real number $x$ with $i_-(x) \le i \le i_+(x)$, and at every such $x$ the number $F(x) - ix$ takes its largest value $b_i$.
   - (ii) $b_i \le c_i$ for all $i \in A$, and $b_m = c_m$, $b_n = c_n$.
   - (iii) $F$ and its least-coefficient form are equal as functions.
   - (iv) If a tropical polynomial with exponent set $A'$ and coefficients $(c'_i)$ is equal to $F$ as a function, then $\min A' = m$, $\max A' = n$ and $b_i \le c'_i$ for all $i \in A'$.
2. (Differences are tropical roots) If $m \le i \le n$, then $b_i = c_n + \sum_{j=1}^{n-i} r_j$. Hence $b_{i-1} - b_i = r_{n-i+1}$ if $m < i \le n$, and $2b_i \le b_{i-1} + b_{i+1}$ if $m < i < n$.
3. (Formula in terms of the coefficients) Let $m \le i \le n$. For $p, q \in A$ with $p \le i \le q$ put
   $$
   e_i(p, q) = \frac{(q - i)c_p + (i - p)c_q}{q - p}
   $$
   if $p < q$, and $e_i(p, q) = c_i$ if $p = q = i$. Then $b_i$ is the minimum of $e_i(p, q)$ over all such $p$, $q$.
4. (**Newton polygon**) Let $m < n$. The broken line joining the points $(m, b_m), (m + 1, b_{m+1}), \dots, (n, b_n)$ of the plane in this order by segments is called the **lower boundary** of the Newton polygon of $F$. For $m < i \le n$ the slope of the segment joining $(i - 1, b_{i-1})$ and $(i, b_i)$ is $-r_{n-i+1}$, and the slopes do not decrease from left to right. A real number $\rho$ is a tropical root of $F$ exactly when $-\rho$ is the slope of one of these segments, and the number of segments with slope $-\rho$ is the multiplicity of $\rho$.
:::

## 직관

계수를 바꾸어도 함수가 그대로일 때가 있습니다. 항 $c_i + ix$의 그래프가 $F$의 그래프보다 위에 떠 있으면, 그 직선을 $F$의 그래프에 닿을 때까지 내려도 최솟값은 변하지 않습니다. 닿는 순간의 계수가 $b_i$입니다. 모든 항을 이렇게 내려놓은 것이 최소 계수 꼴이고, 함수 하나에 하나씩 정해집니다.

최소 계수를 점 $(i, b_i)$로 찍어 이으면 아래로 불룩한 꺾인 선이 됩니다. 원래의 점 $(i, c_i)$들을 못이라고 생각하고 아래에서 고무줄을 당겨 붙인 모양입니다. (3)의 식이 그 고무줄의 높이입니다. 못 두 개를 이은 선분이 $i$에서 갖는 높이 가운데 가장 낮은 것이 $b_i$입니다.

기울기의 부호가 뒤집히는 까닭은 이렇습니다. 왼쪽 점 $i - 1$의 항과 오른쪽 점 $i$의 항이 같아지는 $x$는 $b_{i-1} + (i - 1)x = b_i + ix$의 해이고, 그것은 $x = b_{i-1} - b_i$, 곧 기울기에 $-1$을 곱한 수입니다. 그래서 가파르게 내려가는 왼쪽 선분이 큰 근에, 오른쪽 선분이 작은 근에 해당합니다.

## 증명

:::idea
$F(x) - ix$는 두 항 $c_p + px$와 $c_q + qx$로 위에서 눌립니다. 두 항의 비율을 잘 섞으면 $x$가 지워지고 $e_i(p, q)$가 남습니다. 두 항이 함께 최솟값을 주는 점에서는 이 어림이 등호가 됩니다.
:::

:::hint
$p < i < q$일 때 $\lambda p + \mu q = i$이고 $\lambda + \mu = 1$인 $\lambda$, $\mu$를 구해, $F(x) \le c_p + px$와 $F(x) \le c_q + qx$에 각각 곱해 더해 봅시다.
:::

:::proof
앞의 두 항목의 항을 "다항식의 (1)", "기본정리의 (1)"처럼 적는다.

**(가) 위에서의 어림.** $m \le i \le n$이고 $p, q \in A$, $p \le i \le q$이면 모든 실수 $x$에서 $F(x) - ix \le e_i(p, q)$임을 보이자. $p = q = i$이면 $F(x) \le c_i + ix$이다. $p < q$이면 $\lambda = \dfrac{q - i}{q - p}$, $\mu = \dfrac{i - p}{q - p}$로 둔다. 둘은 $0$ 이상이고 $\lambda + \mu = 1$, $\lambda p + \mu q = i$이다. 따라서
$$
\begin{aligned}
F(x) &= \lambda F(x) + \mu F(x) \\
&\le \lambda(c_p + px) + \mu(c_q + qx) \\
&= e_i(p, q) + ix
\end{aligned}
$$
이다.

**(나) 등호.** $i_-(x) \le i \le i_+(x)$이면 $p = i_-(x)$, $q = i_+(x)$로 두자. 둘은 $A_F(x)$의 원소이므로 $c_p + px = c_q + qx = F(x)$이고, (가)의 부등호가 등호가 된다. 곧 $F(x) - ix = e_i(p, q)$이다.

**(1)의 (i)과 (3)의 증명.** $m \le i \le n$이라 하자. $F$에 열대 근이 없으면 기본정리의 (1)의 (i)에 의해 $m = n = i$이고 모든 $x$에서 $i_-(x) = i_+(x) = i$이다. 열대 근 $\rho_1 < \cdots < \rho_s$가 있으면, 기본정리의 (1)의 (ii)에 의해 $i_+(\rho_1) = n$, $i_-(\rho_s) = m$이고 $i_-(\rho_k) = i_+(\rho_{k+1})$이다. $i_-(\rho_k) \le i$인 $k$ 가운데 가장 작은 것을 잡자($k = s$가 이 조건을 만족하므로 있다). $k = 1$이면 $i \le n = i_+(\rho_1)$이고, $k > 1$이면 $i < i_-(\rho_{k-1}) = i_+(\rho_k)$이다. 어느 경우에나 $i_-(\rho_k) \le i \le i_+(\rho_k)$이다. 따라서 (i)의 $x$가 있다.

그런 $x$를 아무것이나 잡고 $p = i_-(x)$, $q = i_+(x)$라 하자. (가)와 (나)에 의해 모든 실수 $y$에서 $F(y) - iy \le e_i(p, q) = F(x) - ix$이다. 따라서 $F(x) - ix$가 최댓값이고 $b_i = e_i(p, q)$이다. 또 (가)에 의해 모든 $p'$, $q'$에서 $b_i \le e_i(p', q')$이므로 $b_i$는 $e_i(p', q')$의 최솟값이다. 이것이 (3)이다.

**(1)의 나머지 증명.** (ii) $i \in A$이면 (3)에서 $p = q = i$로 두어 $b_i \le c_i$이다. $i = m$이면 $p \le m$인 $p \in A$는 $m$뿐이므로 $e_m(m, q)$는 $q = m$이든 $q > m$이든 $c_m$이고, $b_m = c_m$이다. $i = n$일 때도 같다.

(iii) $x$를 실수라 하자. 모든 $i$에서 $b_i \ge F(x) - ix$이므로 $b_i + ix \ge F(x)$이다. $i \in A_F(x)$이면 (ii)에 의해 $b_i + ix \le c_i + ix = F(x)$이다. 따라서 $m \le i \le n$에 걸친 $b_i + ix$의 최솟값은 $F(x)$이다.

(iv) 두 다항식은 함수로서 같으므로 $x$마다 $i_-(x)$와 $i_+(x)$가 같다(다항식의 (3)의 (ii)). 열대 근이 있으면 기본정리의 (1)의 (ii)에 의해 가장 큰 지수는 가장 작은 근에서의 $i_+$이고 가장 작은 지수는 가장 큰 근에서의 $i_-$이므로 두 다항식에서 같다. 열대 근이 없으면 지수 집합이 원소 하나이고 그것은 $i_-(0)$이다. $b_i$의 정의에는 $F$의 함수만 쓰이므로, 새 다항식에 (ii)를 쓰면 $b_i \le c'_i$이다.

**(2)의 증명.** $m \le i \le n$이라 하고 $i_-(x) \le i \le i_+(x)$인 $x$를 잡자. $r_j$ 가운데 $x$보다 작은 것은 $n - i_+(x)$개이고 $x$ 이하인 것은 $n - i_-(x)$개임을 보이자. $x$가 열대 근 $\rho_k$이면, $\rho_1, \dots, \rho_{k-1}$의 중복도의 합은 이웃한 항이 지워져 $n - i_+(\rho_k)$이고 여기에 $\rho_k$의 중복도를 더하면 $n - i_-(\rho_k)$이다. $x$가 열대 근이 아니면 $i_-(x) = i_+(x) = i$이고, $x$보다 작은 열대 근 가운데 가장 큰 것이 $\rho_k$이면 기본정리의 (1)의 (ii)에 의해 $i = i_-(\rho_k)$이므로 개수는 $n - i$이며, 그런 근이 없으면 $i = n$이고 개수는 $0$이다.

$n - i_+(x) \le n - i \le n - i_-(x)$이므로 $j \le n - i$이면 $r_j \le x$이고 $j > n - i$이면 $r_j \ge x$이다. 기본정리의 (2)에 의해
$$
\begin{aligned}
b_i &= F(x) - ix \\
&= c_n + (m - i)x \\
&\qquad + \sum_{j=1}^{n-i} r_j + (i - m)x \\
&= c_n + \sum_{j=1}^{n-i} r_j
\end{aligned}
$$
이다. $i - 1$과 $i$의 식을 빼면 $b_{i-1} - b_i = r_{n-i+1}$이다. $m < i < n$이면 $b_i - b_{i+1} = r_{n-i} \le r_{n-i+1} = b_{i-1} - b_i$이므로 $2b_i \le b_{i-1} + b_{i+1}$이다.

**(4)의 증명.** $(i - 1, b_{i-1})$과 $(i, b_i)$를 잇는 선분의 기울기는 $b_i - b_{i-1} = -r_{n-i+1}$이다. $i$가 커지면 $r_{n-i+1}$은 늘지 않으므로 기울기는 줄지 않는다. $i$가 $m + 1$부터 $n$까지 움직이면 $n - i + 1$은 $n - m$부터 $1$까지 한 번씩 나온다. 따라서 기울기가 $-\rho$인 선분의 개수는 $r_j = \rho$인 $j$의 개수이고, 기본정리의 (3)에 의해 이것은 $\rho$의 중복도이다.
:::

## 예시와 반례

:::example[빈자리가 있는 사차 다항식]
$A = \{0, 1, 4\}$이고 $c_0 = 4$, $c_1 = 5$, $c_4 = 0$이라 합시다. $b_0 = 4$, $b_4 = 0$입니다. $i = 1$에서는 $c_1 = 5$와 $e_1(0, 4) = \dfrac{3 \cdot 4 + 1 \cdot 0}{4} = 3$ 가운데 작은 $3$이 $b_1$입니다. 같은 방법으로 $b_2 = \min\{e_2(0, 4),\ e_2(1, 4)\} = \min\{2,\ \tfrac{10}{3}\} = 2$, $b_3 = \min\{1,\ \tfrac{5}{3}\} = 1$입니다. 최소 계수는 $4, 3, 2, 1, 0$이고 이웃한 차가 모두 $1$이므로 $1$이 중복도 $4$인 열대 근입니다. 실제로 $F(x) = \min\{4, 5 + x, 4x\} = 4\min\{x, 1\}$입니다.
:::

:::example[뉴턴 다각형의 기울기]
계수가 차수 $0$부터 $6, 3, 1, 0$이면 이웃한 차는 $3, 2, 1$입니다. 점 $(0, 6)$, $(1, 3)$, $(2, 1)$, $(3, 0)$을 이은 선의 기울기는 $-3, -2, -1$이고 열대 근은 $3, 2, 1$입니다. 이때 $b_i = c_i$입니다.
:::

:::counterexample[계수의 차를 바로 근으로 읽은 경우]
계수가 $(0, 5, 0)$이면 이웃한 계수의 차 $c_{i-1} - c_i$는 $-5$와 $5$입니다. 그러나 열대 근은 중복도가 $2$인 $0$뿐입니다. 최소 계수 $(0, 0, 0)$으로 바꾼 뒤에 차를 읽어야 합니다.
:::

## 확인 질문

:::check[최소 계수 꼴의 최소 계수 꼴은 무엇입니까?]
자기 자신입니다. (1)의 (iii)에 의해 두 다항식은 함수로서 같고, $b_i$는 함수와 $i$만으로 정해집니다.
:::

:::check[$F(x) = \min\{2,\ 2x\}$에서 $b_1$을 정의와 (3)의 두 방법으로 구해 보세요.]
(3)에서 $1 \notin A$이므로 $p = 0$, $q = 2$뿐이고 $b_1 = \dfrac{2 + 0}{2} = 1$입니다. 정의로는 $F(x) - x = \min\{2 - x,\ x\}$의 최댓값이고, $x = 1$에서 $1$입니다.
:::
