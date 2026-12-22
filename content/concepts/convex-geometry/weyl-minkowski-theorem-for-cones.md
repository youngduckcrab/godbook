---
title: 볼록 뿔의 바일–민코프스키 정리
title_en: Weyl–Minkowski Theorem for Convex Cones
aliases: [바일의 정리, 민코프스키의 정리, 유한생성 볼록 뿔과 다면체, Weyl theorem, Minkowski theorem, Farkas-Minkowski-Weyl theorem]
kind: theorem
field: convex-geometry
msc: ["52A20", "52B11"]
level: undergrad
summary: ℝⁿ 의 부분집합이 유한 개의 벡터가 생성하는 볼록 뿔인 것은 정확히 유한 개의 동차 일차부등식의 해집합 {x ∈ ℝⁿ | Ax ≤ 0} 일 때이다. A 의 행들이 생성하는 볼록 뿔을 Bx ≤ 0 으로 적으면 B 의 행들이 {Ax ≤ 0} 을 생성한다. 유한생성 볼록 뿔의 교집합, 선형사상에 의한 상과 역상도 유한생성 볼록 뿔이다.
requires: [finite-set, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, linear-map, matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, polyhedron, farkas-lemma, finitely-generated-convex-cone, matrix-product, matrix-of-a-linear-map]
proof: full
sources:
  - ref: nathanson-polytopes-farkas
    loc: "4. Convex cones, Theorem 4 (Weyl), pp.6–7; 5. A duality, Theorem 6 과 Theorem 7 (Minkowski), pp.10–11; 5절의 예, pp.8–10"
    checked: original
    note: "출처의 Theorem 4 가 (1)의 (나) ⇒ (가), Theorem 7 이 (가) ⇒ (나)이고, Theorem 6 이 (2)이다. 출처의 Theorem 6 은 {x : Ax ≤ 0} = {By : y ≥ 0} 이면 {x : Bᵗx ≤ 0} = {Aᵗy : y ≥ 0} 이라고 진술하며, 증명은 한쪽 포함을 (AB)ᵗ ≤ 0 으로, 다른 쪽을 파르카스 보조정리(Theorem 5)로 한다. 이 항목의 (2)는 A 와 B 의 구실을 바꾸어 적은 같은 진술이고 증명의 길도 같다. 출처 5절은 3 × 2 행렬 A₁ 로 두 볼록 뿔을 직접 계산해 이 관계를 보인다. 예시 '평면에서 두 부등식으로 정한 볼록 뿔의 생성원'도 평면의 볼록 뿔을 계산하지만 행렬이 다르다. 선형사상에 의한 cone 의 상이 cone 이라는 것은 Lemma 3(p.6)에 있다. (3)의 (ii)는 여기에 유한생성이라는 것을 더한 것이다."
  - ref: gallier-convex-sets
    loc: "4.4 Fourier-Motzkin Elimination and Cones, p.61; Proposition 4.20, p.62"
    checked: original
    note: "출처는 부등식 Ax ≤ 0 으로 정한 볼록 뿔(H-cone)이 유한 개로 생성한 볼록 뿔(V-cone)임을, 변수 w 를 더해 Ax ≤ w 의 해집합의 생성원을 바로 적고 w = 0 과의 교집합을 좌표 하나씩 취하는 방법으로 보인다. 교집합의 생성원을 적는 것이 Proposition 4.20 이다. 이 항목은 파르카스 보조정리를 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 자연수라 하자. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이고, 볼록 뿔과 $\operatorname{cone}(w_1, \dots, w_p)$, 유한생성 볼록 뿔은 [[finitely-generated-convex-cone|유한생성 볼록 뿔]]의 것이다. 행렬의 행은 [[matrix|행렬]]의 뜻으로 $\mathbb{R}^n$의 원소이다.

1. (바일–민코프스키 정리) $K \subseteq \mathbb{R}^n$에 대하여 다음 둘은 서로 같은 말이다.
   - (가) 어떤 자연수 $m$과 $m \times n$ 행렬 $A$가 있어 $K = \{x \in \mathbb{R}^n : Ax \le 0\}$이다.
   - (나) $K$는 유한생성 볼록 뿔이다.
2. (행으로 옮기기) $A$가 행이 차례로 $r_1, \dots, r_m$인 $m \times n$ 행렬이고 $B$가 행이 차례로 $s_1, \dots, s_q$인 $q \times n$ 행렬이라 하자($m$, $q$는 자연수).
   $$
   \begin{aligned}
   &\operatorname{cone}(r_1, \dots, r_m) \\
   &\quad = \{x \in \mathbb{R}^n : Bx \le 0\}
   \end{aligned}
   $$
   이면
   $$
   \begin{aligned}
   &\operatorname{cone}(s_1, \dots, s_q) \\
   &\quad = \{x \in \mathbb{R}^n : Ax \le 0\}
   \end{aligned}
   $$
   이다.
3. (유한생성 볼록 뿔을 만드는 연산) $p$가 자연수이고 $K$, $L$이 $\mathbb{R}^n$의 유한생성 볼록 뿔이라 하자.
   - (i) $K \cap L$은 유한생성 볼록 뿔이다.
   - (ii) $T : \mathbb{R}^n \to \mathbb{R}^p$가 [[linear-map|선형사상]]이면 $T(K)$는 $\mathbb{R}^p$의 유한생성 볼록 뿔이다.
   - (iii) $T : \mathbb{R}^p \to \mathbb{R}^n$이 선형사상이면 $\{u \in \mathbb{R}^p : Tu \in K\}$는 $\mathbb{R}^p$의 유한생성 볼록 뿔이다.
:::

:::english
Let $n$ be a natural number. Between vectors $\le$ is the componentwise order; convex cones, $\operatorname{cone}(w_1, \dots, w_p)$ and finitely generated convex cones are as in the entry on finitely generated convex cones. The rows of a matrix with $n$ columns are elements of $\mathbb{R}^n$.

1. (Weyl–Minkowski theorem) For $K \subseteq \mathbb{R}^n$ the following are equivalent.
   - (a) $K = \{x \in \mathbb{R}^n : Ax \le 0\}$ for some natural number $m$ and some $m \times n$ matrix $A$.
   - (b) $K$ is a finitely generated convex cone.
2. (Passing to the rows) Let $A$ be the $m \times n$ matrix with rows $r_1, \dots, r_m$ and $B$ the $q \times n$ matrix with rows $s_1, \dots, s_q$, where $m$, $q$ are natural numbers. If
   $$
   \begin{aligned}
   &\operatorname{cone}(r_1, \dots, r_m) \\
   &\quad = \{x \in \mathbb{R}^n : Bx \le 0\},
   \end{aligned}
   $$
   then
   $$
   \begin{aligned}
   &\operatorname{cone}(s_1, \dots, s_q) \\
   &\quad = \{x \in \mathbb{R}^n : Ax \le 0\}.
   \end{aligned}
   $$
3. (Operations) Let $p$ be a natural number and $K$, $L$ finitely generated convex cones in $\mathbb{R}^n$.
   - (i) $K \cap L$ is a finitely generated convex cone.
   - (ii) If $T : \mathbb{R}^n \to \mathbb{R}^p$ is linear, then $T(K)$ is a finitely generated convex cone in $\mathbb{R}^p$.
   - (iii) If $T : \mathbb{R}^p \to \mathbb{R}^n$ is linear, then $\{u \in \mathbb{R}^p : Tu \in K\}$ is a finitely generated convex cone in $\mathbb{R}^p$.
:::

## 직관

볼록 뿔을 생성하는 벡터로 적는 것과 부등식으로 적는 것이 같은 부분집합들을 준다는 정리입니다. 한쪽 방향, 생성하는 벡터에서 부등식으로 가는 것은 소거로 이미 얻었습니다. 다른 방향은 부등식만 보고 유한 개의 생성하는 벡터를 찾아내라는 것이라 새 소거가 필요해 보이지만, (2)가 앞의 방향을 한 번 더 써서 해결합니다.

(2)를 이해하려면 부등식 $\langle r_i, x \rangle \le 0$에서 $r_i$와 $x$가 같은 구실을 한다는 것을 보면 됩니다. $A$의 행들과 $B$의 행들 사이에는 모든 $i$, $j$에서 $\langle s_j, r_i \rangle \le 0$이라는 관계가 있고, 이 관계는 $r$과 $s$를 바꾸어도 그대로입니다. 그래서 "$r$들이 생성하는 것이 $B$의 부등식의 해집합"이면 "$s$들이 생성하는 것이 $A$의 부등식의 해집합"이 됩니다. 관계만으로 나오는 것은 한쪽 포함이고, 다른 쪽 포함에는 파르카스 보조정리가 쓰입니다.

두 적는 법이 모두 있으면 어려운 물음이 쉬워집니다. 교집합은 부등식으로 적으면 부등식을 모으는 일이고, 선형사상에 의한 상은 생성하는 벡터로 적으면 그 벡터들을 옮기는 일입니다. (3)은 물음마다 편한 쪽으로 옮겨 가서 답한 것입니다.

## 증명

:::idea
(2)가 중심이다. $s_j$가 $\{x : Ax \le 0\}$의 원소라는 것은 $r_i$가 $\{x : Bx \le 0\}$의 원소라는 것과 같은 부등식이다. 거꾸로 $Ax \le 0$인 $x$가 $s_j$들로 생성되지 않으면, 파르카스 보조정리가 $Bu \le 0$이고 $\langle u, x \rangle > 0$인 $u$를 주는데 이 $u$는 가정에 의해 $r_i$들로 생성되므로 모순이다. (1)의 (가)에서 (나)로 가는 쪽은 $A$의 행들이 생성하는 볼록 뿔에 (2)를 쓴 것이다.
:::

:::hint
$Ax \le 0$이고 $u = y_1r_1 + \cdots + y_mr_m$, $y \ge 0$이면 $\langle u, x \rangle$의 부호는 무엇입니까?
:::

:::proof
행이 차례로 $r_1, \dots, r_m$인 행렬 $A$에 대하여 $A^T$의 $i$번째 열은 $r_i$이므로([[transpose|전치행렬]]의 (2)) 유한생성 볼록 뿔의 정의에 의해
$$
\begin{aligned}
&\operatorname{cone}(r_1, \dots, r_m) \\
&\quad = \{A^T y : y \in \mathbb{R}^m,\ y \ge 0\}
\end{aligned}
$$
이다. $B$에 대해서도 같다. 또 $Ax$의 $i$번째 값은 $\langle r_i, x \rangle$이다([[standard-inner-product|표준내적]]의 (3)).

**(2)의 증명.** $K = \{x \in \mathbb{R}^n : Ax \le 0\}$이라 하자.

$\operatorname{cone}(s_1, \dots, s_q) \subseteq K$를 보인다. 모든 $i$에서 $r_i \in \operatorname{cone}(r_1, \dots, r_m)$이므로(유한생성 볼록 뿔의 (2)) 가정에 의해 $Br_i \le 0$, 곧 모든 $j$에서 $\langle s_j, r_i \rangle \le 0$이다. 따라서 모든 $j$에서 $As_j \le 0$이고 $s_j \in K$이다. $K$는 볼록 뿔이므로(유한생성 볼록 뿔의 (3)) 같은 항목의 (2)에 의해 $\operatorname{cone}(s_1, \dots, s_q) \subseteq K$이다.

$K \subseteq \operatorname{cone}(s_1, \dots, s_q)$를 보인다. $x \in K$이고 $x \notin \operatorname{cone}(s_1, \dots, s_q)$라 가정하자. $x = B^T z$이고 $z \ge 0$인 $z \in \mathbb{R}^q$가 없으므로, [[farkas-lemma|파르카스 보조정리]]의 (2)를 $n \times q$ 행렬 $B^T$와 우변 $x$에 쓰면 $Bv \ge 0$이고 $\langle x, v \rangle < 0$인 $v \in \mathbb{R}^n$이 있다. $u = -v$로 두면 $Bu \le 0$이고 $\langle x, u \rangle > 0$이다. 가정에 의해 $u \in \operatorname{cone}(r_1, \dots, r_m)$이므로 $u = A^T y$이고 $y \ge 0$인 $y \in \mathbb{R}^m$이 있다. 표준내적의 (4)와 성분별 순서의 (4)에 의해, $Ax \le 0$이고 $y \ge 0$이므로
$$
\begin{aligned}
\langle x, u \rangle &= \langle x, A^T y \rangle \\
&= \langle Ax, y \rangle \le \langle 0, y \rangle = 0
\end{aligned}
$$
이다. 이것은 $\langle x, u \rangle > 0$과 어긋난다.

**(1)의 증명.** (나)이면 (가)인 것은 유한생성 볼록 뿔의 (4)이다. (가)가 성립한다고 하고 $r_1, \dots, r_m$을 $A$의 행이라 하자. 유한생성 볼록 뿔의 (4)를 $\operatorname{cone}(r_1, \dots, r_m)$에 쓰면 자연수 $q$와 $q \times n$ 행렬 $B$가 있어 이 볼록 뿔이 $\{x : Bx \le 0\}$이다. (2)에 의해 $K = \{x : Ax \le 0\}$은 $B$의 행들이 생성하는 볼록 뿔이다.

**(3)의 증명.** (i) (1)에 의해 $K = \{x : Ax \le 0\}$, $L = \{x : A'x \le 0\}$이고, [[polyhedron|다면체]]의 (2)의 (ii)에 의해 $K \cap L = \left\{x : \begin{pmatrix} A \\ A' \end{pmatrix} x \le 0\right\}$이다. 다시 (1)을 쓴다.

(ii) $K = \operatorname{cone}(w_1, \dots, w_l)$이면 [[linear-map|선형사상]]의 (T5)에 의해 $T(y_1w_1 + \cdots + y_lw_l) = y_1Tw_1 + \cdots + y_lTw_l$이므로 $T(K) = \operatorname{cone}(Tw_1, \dots, Tw_l)$이다.

(iii) $K = \{x : Ax \le 0\}$이고 $[T]$가 [[matrix-of-a-linear-map|선형사상의 행렬]]이면 $A(Tu) = (A[T])u$이므로([[matrix-product|행렬의 곱]]의 (1)) $\{u : Tu \in K\} = \{u : (A[T])u \le 0\}$이다. (1)을 쓴다.
:::

## 예시와 반례

:::example[평면에서 두 부등식으로 정한 볼록 뿔의 생성원]
$K = \{x \in \mathbb{R}^2 : x_1 \le 2x_2,\ x_2 \le 3x_1\}$을 봅시다. $A = \begin{pmatrix} 1 & -2 \\ -3 & 1 \end{pmatrix}$의 행은 $r_1 = (1, -2)$, $r_2 = (-3, 1)$입니다. (2)를 쓰려면 $\operatorname{cone}(r_1, r_2)$를 부등식으로 적습니다. $x = y_1r_1 + y_2r_2$를 풀면
$$
\begin{aligned}
y_1 &= -\tfrac{1}{5}(x_1 + 3x_2), \\
y_2 &= -\tfrac{1}{5}(2x_1 + x_2)
\end{aligned}
$$
이므로 $y \ge 0$은 $x_1 + 3x_2 \le 0$, $2x_1 + x_2 \le 0$입니다. 따라서 $B = \begin{pmatrix} 1 & 3 \\ 2 & 1 \end{pmatrix}$이고, (2)에 의해 $K = \operatorname{cone}((1, 3), (2, 1))$입니다. 두 생성하는 벡터는 각각 $K$의 두 부등식 가운데 하나를 등호로 만족합니다. $(1, 3)$에서는 $x_2 = 3x_1$이고 $(2, 1)$에서는 $x_1 = 2x_2$입니다.
:::

:::example[정사각형 위에 세운 볼록 뿔]
$K = \{x \in \mathbb{R}^3 : 0 \le x_1 \le x_3,\ 0 \le x_2 \le x_3\}$은 부등식 네 개로 정해지고
$$
\begin{gathered}
(0, 0, 1), \quad (1, 0, 1), \\
(0, 1, 1), \quad (1, 1, 1)
\end{gathered}
$$
이 생성합니다. 네 벡터는 $K$의 원소입니다. 거꾸로 $x \in K$이고 $x_1 \le x_2$이면
$$
\begin{aligned}
x = {}& x_1(1, 1, 1) + (x_2 - x_1)(0, 1, 1) \\
&+ (x_3 - x_2)(0, 0, 1)
\end{aligned}
$$
이고 세 계수는 $0$ 이상입니다. $x_2 \le x_1$이면 첫째와 둘째 성분의 구실을 바꾸면 됩니다. 네 벡터 가운데 하나를 빼면 나머지 셋으로는 $K$를 생성할 수 없습니다. 예를 들어 $(1, 1, 1)$을 나머지 셋에 $0$ 이상인 수 $a$, $b$, $c$를 차례로 곱해 더한 것으로 쓰면 $b = 1$, $c = 1$이고 셋째 성분이 $a + 2 = 1$이 되어 $a = -1$입니다. $\mathbb{R}^3$의 볼록 뿔이지만 벡터 셋으로는 모자랍니다.
:::

:::counterexample[원뿔 $\{x \in \mathbb{R}^3 : x_1^2 + x_2^2 \le x_3^2,\ x_3 \ge 0\}$]
이 집합 $K$는 닫힌 볼록 뿔이지만 유한생성이 아닙니다. 따라서 (1)에 의해 유한 개의 부등식 $Ax \le 0$으로 적을 수도 없습니다.

$a^2 + b^2 = 1$이고 $u = (a, b, 1)$, $v = (a, b, -1)$이라 합시다. $w \in K$이면
$$
\begin{aligned}
0 &\le (w_1 - aw_3)^2 + (w_2 - bw_3)^2 \\
&= w_1^2 + w_2^2 + w_3^2 \\
&\qquad - 2w_3(aw_1 + bw_2) \\
&\le 2w_3(w_3 - aw_1 - bw_2) \\
&= -2w_3\langle v, w \rangle
\end{aligned}
$$
입니다. $w_3 > 0$이면 $\langle v, w \rangle \le 0$이고, $\langle v, w \rangle = 0$이면 $w = w_3u$입니다. $w_3 = 0$이면 $w = 0$입니다.

$K = \operatorname{cone}(g_1, \dots, g_p)$라고 합시다. $u \in K$이므로 $u = y_1g_1 + \cdots + y_pg_p$이고 $y \ge 0$입니다. $\langle v, u \rangle = a^2 + b^2 - 1 = 0$인데 각 항 $y_k\langle v, g_k \rangle$는 $0$ 이하이므로 모두 $0$입니다. $u \ne 0$이므로 $y_k > 0$이고 $g_k \ne 0$인 $k$가 있고, $\langle v, g_k \rangle = 0$이므로 이 $g_k$는 $u$의 양수배입니다. 곧 $a^2 + b^2 = 1$인 $(a, b)$마다 $(a, b, 1)$의 양수배가 $g_1, \dots, g_p$ 가운데 있습니다. 서로 다른 $(a, b)$에서 나온 $(a, b, 1)$은 서로의 양수배가 아니므로 그런 $(a, b)$는 많아야 $p$개입니다. 그러나 $(a, \sqrt{1 - a^2})$ ($0 \le a \le 1$)은 무한히 많으므로 모순입니다.

$K$가 볼록 뿔이라는 것도 위의 계산에서 나옵니다. 모든 $(a, b)$에서 $aw_1 + bw_2 \le w_3$이라는 조건이 $K$를 정하기 때문입니다.
:::

## 확인 질문

:::check[$K = \{0\}$과 $K = \mathbb{R}^n$에서 (1)의 (가)와 (나)는 각각 무엇입니까?]
$\{0\}$은 $\begin{pmatrix} I_n \\ -I_n \end{pmatrix} x \le 0$의 해집합이고 $\operatorname{cone}(0)$입니다. $\mathbb{R}^n$은 $1 \times n$ 영행렬 $O$로 $Ox \le 0$의 해집합이고 $\operatorname{cone}(e_1, \dots, e_n, -e_1, \dots, -e_n)$입니다. 앞에서 $I_n$과 $-I_n$의 행들이 생성하는 것은 $\mathbb{R}^n$이고 $O$의 행이 생성하는 것은 $\{0\}$이므로, 두 볼록 뿔은 (2)에서 서로의 짝입니다.
:::

:::check[일반의 다면체 $\{x : Ax \le b\}$도 유한생성 볼록 뿔입니까?]
$b \ne 0$이면 아닐 수 있습니다. 볼록 뿔은 $0$을 품어야 하는데 예를 들어 $\{x \in \mathbb{R}^1 : x_1 \ge 1\}$은 $0$을 품지 않습니다. 유한생성 볼록 뿔의 (3)에 의해 다면체 $\{x : Ax \le b\}$가 볼록 뿔이면 $\{x : Ax \le 0\}$과 같고, 그때는 (1)에 의해 유한생성입니다. $b \ne 0$이어도 $x_1 \le 0$, $x_1 \le 5$처럼 볼록 뿔이 되는 경우가 있습니다.
:::
