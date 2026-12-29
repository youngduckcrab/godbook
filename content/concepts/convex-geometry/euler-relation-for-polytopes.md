---
title: 다포체의 오일러 관계
title_en: Euler's Relation for Polytopes
aliases: [오일러 관계, 볼록다면체의 오일러 공식, "V − E + F = 2", 면의 수의 교대합, Euler relation, Euler–Poincaré formula for polytopes, f-vector]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "다포체의 공집합이 아닌 면마다 차원이 짝수이면 1, 홀수이면 −1 을 주어 더하면 1 이다. 3차원에서는 꼭짓점의 수에서 모서리의 수를 빼고 패싯의 수를 더하면 2 라는 말이다. 증명은 초평면으로 다포체를 쓸어 가며 단면의 합을 견주는 귀납법이다."
requires: [even-and-odd, strong-induction, power-of-a-real-number, sum-over-a-finite-set, maximum-of-finite-set, standard-inner-product, standard-basis, convex-hull-of-a-set, maximum-at-an-extreme-point, polytope, face-of-a-polytope, faces-by-active-inequalities, polytope-face-examples, sections-of-a-polytope]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.1 절 첫머리, p.111–112; 7.2 절 Definition 7.3 과 Remark, p.120–121; Theorem 7.6, p.121–123"
    checked: original
    note: "출처의 Theorem 7.6 은 (1)과 (3)의 식을 함께 진술하고, f_{−1} = 1 까지 넣어 합이 0 이 되는 (2)의 꼴은 p.112 에 적는다. 출처는 껍질 벗기기(shelling)를 써서 차원과 패싯의 개수에 대한 귀납법으로 증명한다. 이 항목의 증명은 그것이 아니고, 평행한 초평면들로 자른 단면에 차원에 대한 귀납 가정을 쓴다. 껍질 벗기기도, 초평면의 일반 위치도 쓰지 않는다."
  - ref: hlineny-euler-poincare
    loc: "Theorem 1, p.1; Lemma 2 와 두 증명, p.2–6"
    checked: original
    note: "Theorem 1 은 차원이 1 이상인 다포체에서 (1)과 같은 식이다. 출처도 껍질 벗기기를 쓰지 않고 차원에 대한 귀납법으로 증명한다. 다만 두 증명은 모두 일반 위치에 있는 직선을 잡고 면마다의 값을 패싯에 나누어 두 번 세며, 귀납 가정은 패싯과 그것을 사영한 다포체에 쓴다."
  - ref: hol-light-polyhedra-and-pick
    loc: "EULER_POINCARE_FULL, 100/polyhedron.ml:2100–2104; EULER_RELATION, 100/polyhedron.ml:2178–2183"
    checked: original
    note: "앞의 것은 차원이 공간의 차원과 같은 다포체에서 (1)의 식이고, 뒤의 것은 ℝ³ 의 3차원 다포체에서 꼭짓점의 수와 2차원 면의 수의 합에서 모서리의 수를 빼면 2 라는 것이다. (4)의 (iii)에 해당한다. 증명은 초평면들이 공간을 나눈 조각들의 교대합을 쓰는 것으로 이 항목과 다르다."
  - ref: afp-polytopes-and-pick
    loc: "Euler_Poincare_full, Euler_Formula.thy:1579–1582; Euler_relation, Euler_Formula.thy:1626–1629"
    checked: original
    note: "앞의 것은 차원이 공간의 차원과 같은 다포체에서 (1)의 식이고, 뒤의 것은 3차원 공간의 3차원 다포체에서 (4)의 (iii)에 해당한다. 파일의 첫머리는 HOL Light 에서 옮긴 것이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]], $d = \dim P$이다. 면과 그 차원, 꼭짓점, 모서리, 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이다. $\emptyset$은 차원이 $-1$인 면이고 $P$는 차원이 $d$인 면이다. $P$의 면은 유한 개이다. $-1 \le i \le d$인 정수 $i$에 대하여 $P$의 $i$차원 면의 개수를 $f_i(P)$로 쓴다. $f_{-1}(P) = f_d(P) = 1$이고 $f_0(P) = |\operatorname{ext} P|$이다.

정수 $k$에 대하여 $(-1)^k$는 $k$가 [[even-and-odd|짝수]]이면 $1$, 홀수이면 $-1$이다. $k \ge 0$이면 이것은 [[power-of-a-real-number|실수의 거듭제곱]]과 같은 수이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

1. (**오일러 관계**) $F$가 $P$의 공집합이 아닌 면 전체를 돌 때
   $$
   \sum_{F \ne \emptyset} (-1)^{\dim F} = 1
   $$
   이다. $P$ 자신도 더한다. 곧 $\sum_{i=0}^{d} (-1)^i f_i(P) = 1$이다.
2. (공집합까지 더하기) $G$가 $P$의 공집합이 아닌 면이고 $F$가 $G$에 포함되는 $P$의 면 전체를 돌 때
   $$
   \sum_{F \subseteq G} (-1)^{\dim F} = 0
   $$
   이다. $F = \emptyset$의 항은 $-1$이다. 특히 $G = P$이면 $\emptyset$과 $P$를 포함한 $P$의 모든 면에 걸친 합이 $0$이다.
3. (진면만 더하기) $d \ge 1$이면
   $$
   \sum_{i=0}^{d-1} (-1)^i f_i(P) = 1 - (-1)^d
   $$
   이다. 오른쪽은 $d$가 홀수이면 $2$이고 짝수이면 $0$이다.
4. (낮은 차원)
   - (i) $d = 1$이면 $f_0(P) = 2$이다.
   - (ii) $d = 2$이면 $f_0(P) = f_1(P)$이다.
   - (iii) $d = 3$이면 $f_0(P) - f_1(P) + f_2(P) = 2$이다. 꼭짓점, 모서리, 패싯의 수를 $V$, $E$, $F$로 쓰면 $V - E + F = 2$이다.
:::

:::english
$n$ is a natural number, $P \subseteq \mathbb{R}^n$ is a polytope, and $d = \dim P$. Faces and their dimensions, vertices, edges and facets are those of the entry on faces of a polytope. $\emptyset$ is a face of dimension $-1$ and $P$ is a face of dimension $d$. $P$ has finitely many faces. For an integer $i$ with $-1 \le i \le d$, $f_i(P)$ denotes the number of $i$-dimensional faces of $P$. We have $f_{-1}(P) = f_d(P) = 1$ and $f_0(P) = |\operatorname{ext} P|$.

For an integer $k$, $(-1)^k$ is $1$ if $k$ is even and $-1$ if $k$ is odd. For $k \ge 0$ this is the same number as the power of a real number. Sums are sums over finite sets.

1. (**Euler's relation**) With $F$ running over all nonempty faces of $P$,
   $$
   \sum_{F \ne \emptyset} (-1)^{\dim F} = 1.
   $$
   $P$ itself is included. That is, $\sum_{i=0}^{d} (-1)^i f_i(P) = 1$.
2. (Including the empty face) If $G$ is a nonempty face of $P$ and $F$ runs over all faces of $P$ contained in $G$, then
   $$
   \sum_{F \subseteq G} (-1)^{\dim F} = 0.
   $$
   The term for $F = \emptyset$ is $-1$. In particular, for $G = P$, the sum over all faces of $P$, including $\emptyset$ and $P$, is $0$.
3. (Proper faces only) If $d \ge 1$, then
   $$
   \sum_{i=0}^{d-1} (-1)^i f_i(P) = 1 - (-1)^d.
   $$
   The right-hand side is $2$ if $d$ is odd and $0$ if $d$ is even.
4. (Low dimensions)
   - (i) If $d = 1$, then $f_0(P) = 2$.
   - (ii) If $d = 2$, then $f_0(P) = f_1(P)$.
   - (iii) If $d = 3$, then $f_0(P) - f_1(P) + f_2(P) = 2$. Writing $V$, $E$, $F$ for the numbers of vertices, edges and facets, $V - E + F = 2$.
:::

## 직관

식빵 한 덩어리를 왼쪽 끝에서 오른쪽 끝까지 평행하게 썰어 봅니다. 단면은 차원이 하나 낮은 다포체이거나, 양 끝에서는 더 작은 면일 수도 있습니다. 차원에 대한 귀납법을 쓰면 단면마다 교대합이 $1$이라는 것을 이미 압니다. 남은 일은 단면들의 교대합에서 $P$의 교대합을 되찾는 것입니다.

칼을 대는 자리를 두 종류로 잡습니다. 하나는 꼭짓점이 놓인 자리이고, 다른 하나는 이웃한 두 자리의 한가운데입니다. 꼭짓점이 놓인 자리가 $k + 1$곳이면 그 사이는 $k$곳입니다. $P$의 면 하나는 여러 단면에 자국을 남기지만, 꼭짓점 자리의 자국은 더하고 사이의 자국은 빼면 면마다 정확히 한 번 몫만 남습니다. 그래서 $P$의 교대합은 $(k + 1) - k = 1$입니다.

비슷한 이름의 다른 정리와는 세는 대상이 다릅니다. [[euler-formula-for-drawings|그림의 오일러 공식]]은 평면에 그린 그래프의 꼭짓점, 변, 영역을 세고 바깥 영역도 하나로 칩니다. (4)의 (iii)을 거기에서 얻으려면 다포체의 꼭짓점과 모서리를 평면에 그릴 수 있고 그 영역이 패싯과 맞는다는 것을 먼저 보여야 합니다. 이 항목은 그 길을 쓰지 않습니다. [[euler-poincare-formula|오일러–푸앵카레 공식]]은 단체 복합체의 단체를 차원마다 센 교대합이 베티 수의 교대합과 같다는 것입니다. 다포체의 면은 단체가 아닐 수 있으므로 그 공식에 면의 수를 바로 넣을 수는 없습니다. 정다면체에서 $n_0 - n_1 + n_2 = 2$라는 것은 [[types-of-regular-polyhedra|정다면체의 유형]]에서 다섯 줄의 표로 확인한 것이고, 여기서는 정다면체가 아니어도 됩니다.

## 증명

:::idea
좌표 하나를 $\ell$이라 하고, 꼭짓점에서의 $\ell$의 값 $t_0 < \cdots < t_k$와 이웃한 두 값의 가운데 $s_1, \dots, s_k$에서 $P$를 자른다. 귀납 가정에 의해 단면의 교대합은 모두 $1$이다. $t_i$에서의 합을 더하고 $s_i$에서의 합을 빼면, $P$의 면 $F$마다 $(-1)^{\dim F}$가 정확히 한 번 남는다.
:::

:::hint
$\ell$이 면 $F$ 위에서 상수이면 $F$가 자국을 남기는 단면은 몇 개입니까? 상수가 아니면 $\ell$의 최솟값과 최댓값이 $t_a$, $t_b$일 때 그 사이에 $t_i$가 몇 개, $s_i$가 몇 개 있습니까?
:::

:::hint
$\ell$이 $F$ 위에서 상수가 아니면 $F$의 자국은 차원이 하나 작으므로 부호가 바뀝니다.
:::

:::proof
**부호.** $r$이 짝수이면 $r - 1$은 홀수이고, $r$이 홀수이면 $r - 1$은 짝수이므로 모든 정수 $r$에서 $(-1)^{r-1} = -(-1)^r$이다.

다포체 $Q \subseteq \mathbb{R}^n$에 대하여 $\Phi(Q)$를 $Q$의 공집합이 아닌 면 전체의 집합이라 하고
$$
e(Q) = \sum_{G \in \Phi(Q)} (-1)^{\dim G}
$$
로 두자. 다포체의 면의 (2)에 의해 $\Phi(Q)$는 유한집합이다.

**(1)의 증명.** $n$을 정해 두고, $\mathbb{R}^n$의 모든 $d$차원 다포체 $P$에서 $e(P) = 1$이라는 것을 $d$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $d = 0$이면 $P$는 한 점 집합이고 $\Phi(P) = \{P\}$이므로 $e(P) = 1$이다.

$d \ge 1$이고 차원이 $d$보다 작은 $\mathbb{R}^n$의 모든 다포체 $Q$에서 $e(Q) = 1$이라 하자. 다포체의 (2)에 의해 $P$에는 서로 다른 두 점이 있다. 두 점의 좌표가 다른 자리가 있으므로, $P$ 위에서 $j$번째 좌표가 상수가 아닌 가장 작은 $j \in \{1, \dots, n\}$이 있다. $\ell(x) = x_j = \langle e_j, x \rangle$로 두자. 여기서 $e_j$는 [[standard-basis|표준기저]]의 원소이고 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.

**자르는 자리.** $\{\ell(v) : v \in \operatorname{ext} P\}$는 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최솟값]]을 차례로 떼어 내어 그 원소를 작은 것부터 $t_0 < t_1 < \cdots < t_k$라 하자. $P$의 공집합이 아닌 면 $F$에서 $\ell$의 최솟값과 최댓값을 $m_F$, $M_F$라 하자. [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (3)에 의해 두 값은 $\operatorname{ext} F$의 점에서의 값이고, 다포체의 면의 (1)의 (ii)에 의해 $\operatorname{ext} F \subseteq \operatorname{ext} P$이다. 따라서 $m_F$와 $M_F$는 $t_0, \dots, t_k$ 가운데 있다. 특히 $F = P$이면 $m_P = t_0$, $M_P = t_k$이고, $\ell$이 $P$ 위에서 상수가 아니므로 $k \ge 1$이다. $1 \le i \le k$이면
$$
s_i = \frac{t_{i-1} + t_i}{2}
$$
로 두자. $t_{i-1} < s_i < t_i$이다.

**단면의 합.** $u$가 $t_0, \dots, t_k, s_1, \dots, s_k$ 가운데 하나이면 $m_P \le u \le M_P$이다. $Q_u = \{x \in P : \ell(x) = u\}$로 두자. [[sections-of-a-polytope|다포체의 초평면 단면]]의 (1)에 의해 $Q_u$는 차원이 $d$보다 작은 다포체이므로 귀납 가정에 의해 $e(Q_u) = 1$이다. $F \in \Phi(P)$에 대하여 $\varepsilon_u(F)$를
- $\ell$이 $F$ 위에서 상수 $u$이면 $1$,
- $m_F < u < M_F$이면 $-1$,
- 둘 다 아니면 $0$

으로 정한다. 앞의 두 경우는 함께 일어나지 않는다. 단면의 (4)에 의해 $\varepsilon_u(F) \ne 0$인 것은 정확히 $F$의 상대 내부가 $\{x : \ell(x) = u\}$와 만날 때이다. 단면의 (2)의 (ii)에 의해 그런 $F$를 $F \cap Q_u$로 보내는 함수는 $\Phi(Q_u)$로의 전단사이고, (3)과 부호의 성질에 의해 $(-1)^{\dim(F \cap Q_u)} = \varepsilon_u(F)(-1)^{\dim F}$이다. 유한집합 위의 합의 (3)과 (5)의 (iii)에 의해
$$
1 = e(Q_u) = \sum_{F \in \Phi(P)} \varepsilon_u(F)(-1)^{\dim F}
$$
이다.

**면마다의 몫.** $F \in \Phi(P)$에 대하여
$$
N(F) = \sum_{i=0}^{k} \varepsilon_{t_i}(F) - \sum_{i=1}^{k} \varepsilon_{s_i}(F)
$$
로 두고 $N(F) = 1$임을 보인다.

- $\ell$이 $F$ 위에서 상수이면 그 값은 $t_a$이고 $a$는 하나뿐이다. $\varepsilon_{t_a}(F) = 1$이다. $m_F < u < M_F$인 $u$는 없고 $s_1, \dots, s_k$는 모두 $t_a$와 다르므로 나머지는 모두 $0$이다. 따라서 $N(F) = 1 - 0 = 1$이다.
- $\ell$이 $F$ 위에서 상수가 아니면 $m_F = t_a$, $M_F = t_b$이고 $0 \le a < b \le k$이다. $t_a < t_i < t_b$인 것은 정확히 $a + 1 \le i \le b - 1$일 때이고, 그런 $i$는 $b - a - 1$개이다. $t_{i-1} < s_i < t_i$이므로, $i \le a$이면 $s_i < t_a$이고 $i \ge b + 1$이면 $s_i > t_b$이며 $a + 1 \le i \le b$이면 $t_a < s_i < t_b$이다. 곧 $t_a < s_i < t_b$인 $i$는 $b - a$개이다. 따라서 $N(F) = -(b - a - 1) + (b - a) = 1$이다.

**마무리.** 단면의 합의 식을 $u = t_0, \dots, t_k$에서 더하고 $u = s_1, \dots, s_k$에서 뺀다. 왼쪽은 $(k + 1) - k = 1$이다. 오른쪽은 유한집합 위의 합의 (7)과 (4)의 (i)에 의해 더하는 순서를 바꾸면
$$
\begin{aligned}
&\sum_{F \in \Phi(P)} N(F)(-1)^{\dim F} \\
&\quad = \sum_{F \in \Phi(P)} (-1)^{\dim F} = e(P)
\end{aligned}
$$
이다. 따라서 $e(P) = 1$이다. 공집합이 아닌 면의 차원은 $0$ 이상 $d$ 이하이므로, 유한집합 위의 합의 (6)과 (4)의 (iv)로 같은 차원의 면끼리 묶으면 $e(P) = \sum_{i=0}^{d} (-1)^i f_i(P)$이다.

**(2)의 증명.** $G$는 다포체이고, [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 $G$에 포함되는 $P$의 면은 정확히 $G$의 면이다. 공집합이 아닌 것에 걸친 합은 (1)을 $G$에 써서 $1$이고, $F = \emptyset$의 항은 $(-1)^{-1} = -1$이므로 합은 $0$이다.

**(3)과 (4)의 증명.** $d \ge 1$이라 하자. 다포체의 면의 (3)에 의해 $f_d(P) = 1$이므로 (1)에서 $i = d$인 항 $(-1)^d$를 옮기면 (3)이다. $d = 1$, $2$, $3$을 넣으면 차례로 $f_0(P) = 2$, $f_0(P) - f_1(P) = 0$, $f_0(P) - f_1(P) + f_2(P) = 2$이다. $d = 3$이면 패싯은 $2$차원 면이다.
:::

## 예시와 반례

:::example[삼각형을 쓸어 가며 세기]
$\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]입니다. $P = \operatorname{conv}\{v_1, v_2, v_3\}$이고 $v_1 = (0, 0)$, $v_2 = (1, 2)$, $v_3 = (3, 1)$이라 합시다. $\ell(x) = x_1$이면 $t_0 = 0$, $t_1 = 1$, $t_2 = 3$이고 $s_1 = \tfrac{1}{2}$, $s_2 = 2$입니다. 모서리 $\operatorname{conv}\{v_i, v_j\}$를 $v_iv_j$로 쓰고, 면마다 $\varepsilon_u(F)(-1)^{\dim F}$를 적으면 다음과 같습니다. 빈칸은 $0$입니다.

| 면 | $t_0$ | $s_1$ | $t_1$ | $s_2$ | $t_2$ |
|---|---|---|---|---|---|
| $v_1$ | $1$ | | | | |
| $v_2$ | | | $1$ | | |
| $v_3$ | | | | | $1$ |
| $v_1v_2$ | | $1$ | | | |
| $v_2v_3$ | | | | $1$ | |
| $v_1v_3$ | | $1$ | $1$ | $1$ | |
| $P$ | | $-1$ | $-1$ | $-1$ | |

세로로 더하면 어느 열이나 $1$입니다. 양 끝의 단면은 점이고 가운데 세 단면은 선분입니다. 가로로 $t$의 열을 더하고 $s$의 열을 빼면 꼭짓점은 $1$, 모서리는 $-1$, $P$는 $1$입니다. 예를 들어 $v_1v_3$은 $1 - 2 = -1$입니다. 전체는 $3 - 2 = 1$이고, $3 - 3 + 1 = 1$과 같습니다.
:::

:::example[4차원의 정육면체와 교차다포체]
[[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)에 의해 $4$차원 정육면체의 꼭짓점, 모서리, $2$차원 면, 패싯은 차례로 $16$, $32$, $24$, $8$개이고 $16 - 32 + 24 - 8 = 0$입니다. (3)에 의해 $4$차원 교차다포체에서는 $8$, $24$, $32$, $16$개이고 $8 - 24 + 32 - 16 = 0$입니다. $5$차원 교차다포체에서는 $10$, $40$, $80$, $80$, $32$개이고 $10 - 40 + 80 - 80 + 32 = 2$입니다. 짝수 차원에서는 $0$, 홀수 차원에서는 $2$라는 (3)과 맞습니다.
:::

:::counterexample[유계가 아닌 다면체]
$K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$에서 다포체의 면과 같은 식으로 $\operatorname{Fc}_K(a)$를 정합시다. $a$의 성분 가운데 양수가 있으면 $\langle a, x \rangle$는 위로 유계가 아니므로 공집합입니다. 남은 경우에 나오는 집합은 $K$, 두 반직선 $\{x \in K : x_1 = 0\}$과 $\{x \in K : x_2 = 0\}$, 한 점 $\{(0, 0)\}$입니다. 차원은 $2$, $1$, $1$, $0$이고 교대합은 $1 - 2 + 1 = 0$입니다. (1)은 이 $K$에서는 성립하지 않습니다.
:::

:::counterexample[관계식을 만족하지만 나타나지 않는 세 수]
$V = 4$, $E = 7$, $F = 5$이면 $V - E + F = 2$입니다. 그러나 꼭짓점, 모서리, 패싯의 수가 차례로 $4$, $7$, $5$인 $3$차원 다포체는 없습니다. 꼭짓점이 넷인 $3$차원 다포체는 [[polytope|다포체]]의 (3)의 (ii)에 의해 기하적 단체이고, 단체의 모서리는 $C(4, 2) = 6$개이기 때문입니다. 오일러 관계는 면의 수가 만족해야 하는 조건이지만, 이 조건만으로 그런 다포체가 있다고 말할 수는 없습니다.
:::

## 확인 질문

:::check[빠진 수 채우기]
$4$차원 다포체 $P$의 꼭짓점이 $9$개, 모서리가 $20$개, 패싯이 $7$개입니다. $2$차원 면은 몇 개입니까?

---

$18$개입니다. (3)에 의해 $9 - 20 + f_2(P) - 7 = 0$입니다.
:::

:::check[면 전체의 개수]
$\emptyset$과 $P$를 포함해 센 다포체 $P$의 면의 개수는 홀수일 수 있습니까?

---

없습니다. (2)를 $G = P$에 쓰면 차원이 짝수인 면의 개수에서 차원이 홀수인 면의 개수를 뺀 것이 $0$입니다. $\emptyset$은 차원이 $-1$이므로 홀수 쪽에 듭니다. 두 개수가 같으므로 전체는 그 두 배이고 짝수입니다.
:::
