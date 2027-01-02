---
title: 볼록한 좋은 덮개
title_en: "Finite Convex Good Covers"
aliases: ["유한한 볼록 좋은 덮개", "좋은 덮개(다양체)", "마이어–비토리스 귀납", "마이어-비토리스 논법", "드람 코호몰로지의 유한차원성", "good cover of a manifold", "Mayer-Vietoris argument", "finite-dimensionality of de Rham cohomology"]
kind: theorem
field: differential-geometry
msc: ["58A12", "57R55"]
level: grad
summary: "공집합이 아닌 교집합이 모두 유클리드 공간의 볼록 열린집합과 미분동형인 유한한 열린 덮개를 정의하고, 콤팩트 다양체에 그런 덮개가 있다는 것을 작은 좌표 공으로 증명한다. 그런 덮개가 있는 다양체의 성질을 볼록 열린집합에서 시작해 마이어–비토리스 완전열로 쌓아 올리는 귀납 원리와, 드람 코호몰로지가 유한차원이라는 결론을 얻는다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, de-rham-cohomology, mayer-vietoris-for-de-rham-cohomology, de-rham-cohomology-of-spheres, convex-set, convex-function, convexity-by-hessian, mean-value-inequality, lebesgue-number-lemma, distance-to-a-set, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, heine-borel-in-rn, compact-space, unit-sphere-in-rn]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 7절 Good covers and the Mayer-Vietoris argument, Theorem 7.1–7.2, p.46–48"
    checked: original
    note: "좋은 덮개의 정의, 콤팩트 다양체에 유한한 좋은 덮개가 있다는 Theorem 7.1, 코호몰로지가 유한차원이라는 Theorem 7.2, 귀납 논법의 정리가 있다. 출처는 교집합이 축약가능하다는 조건을 쓰고 리만 계량의 측지적으로 볼록한 근방으로 덮개를 만든다. 이 항목은 교집합이 볼록 열린집합과 미분동형이라는 조건을 쓰고 좌표 공의 상이 볼록하다는 (1)로 덮개를 만든다. 반례 '유한한 볼록한 좋은 덮개가 없는 다양체'는 p.47에서 원환면을 끝없이 이어 붙인 곡면으로 말하는 것과 같은 발상이고 다양체가 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
다양체와 차트는 [[abstract-smooth-manifold|매끄러운 다양체]], 미분동형은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것이고, 볼록은 [[convex-set|볼록집합]], $H^k$는 [[de-rham-cohomology|드람 코호몰로지]]의 것이다. $m \ge 0$은 정수이고, $\mathbb{R}^0 = \{0\}$은 볼록 열린집합으로 본다. 열린 공은 $B(x, \varepsilon)$으로 쓴다.

**볼록한 좋은 덮개.** $M$이 $m$차원 다양체이고 $\mathcal{U}$가 합집합이 $M$인 열린집합의 집합이라 하자. $\mathcal{U}$의 유한 개의 원소(하나 이상)의 교집합이 공집합이 아니면 늘 $\mathbb{R}^m$의 볼록 열린집합과 미분동형일 때 $\mathcal{U}$를 $M$의 **볼록한 좋은 덮개**(convex good cover)라 하고, $\mathcal{U}$가 유한집합이면 **유한한** 볼록한 좋은 덮개라 한다. $M = \emptyset$이면 공집합 $\mathcal{U} = \emptyset$이 그런 덮개이다.

다음이 성립한다.

1. (작은 공의 상은 볼록하다) $m \ge 1$이고 $O, O' \subseteq \mathbb{R}^m$이 열린집합, $\psi : O \to O'$이 미분동형이며 $N \subseteq O$가 콤팩트하다고 하자. 그러면 $\varepsilon_0 > 0$이 있어, 모든 $x \in N$과 $0 < \varepsilon \le \varepsilon_0$에서 $B(x, \varepsilon) \subseteq O$이고 $\psi(B(x, \varepsilon))$은 볼록 열린집합이다.
2. (콤팩트 다양체) 콤팩트한 다양체는 유한한 볼록한 좋은 덮개를 갖는다.
3. (그 밖의 예)
   - (i) $n \ge 1$이면 $\{x \in \mathbb{R}^n : x_i > 0\}$과 $\{x \in \mathbb{R}^n : x_i < 0\}$, $1 \le i \le n$은 $\mathbb{R}^n - \{0\}$의 유한한 볼록한 좋은 덮개이다. $\mathbb{R}^n$의 공집합이 아닌 볼록 열린집합 $O$는 $\{O\}$를 갖는다.
   - (ii) $M$과 $L$이 유한한 볼록한 좋은 덮개 $\mathcal{U}$와 $\mathcal{V}$를 가지면 $\{O \times P : O \in \mathcal{U},\ P \in \mathcal{V}\}$는 $M \times L$의 그런 덮개이다.
4. (마이어–비토리스 귀납 원리) $M$이 유한한 볼록한 좋은 덮개를 갖고, $M$의 열린집합에 대한 성질 $\mathcal{P}$가 다음 두 조건을 만족하면 $\mathcal{P}(M)$이 참이다.
   - (가) $\mathcal{P}(\emptyset)$이 참이고, $\mathbb{R}^m$의 공집합이 아닌 볼록 열린집합과 미분동형인 모든 열린집합 $O \subseteq M$에서 $\mathcal{P}(O)$가 참이다.
   - (나) $O, O' \subseteq M$이 열린집합이고 $\mathcal{P}(O)$, $\mathcal{P}(O')$, $\mathcal{P}(O \cap O')$이 참이면 $\mathcal{P}(O \cup O')$이 참이다.

   (가)는 $M$의 열린집합 $O$에 대한 가정이다. $\mathcal{P}$를 $\mathbb{R}^m$의 볼록 열린집합에서만 확인했을 때에는 $\mathcal{P}$가 미분동형으로 옮겨진다는 것을 따로 보여야 (가)가 된다.
5. (유한차원) $M$이 유한한 볼록한 좋은 덮개를 가지면 모든 $k$에서 $H^k(M)$은 유한차원이다. 특히 $M$이 콤팩트하면 그렇다.
:::

:::english
An open cover $\mathcal{U}$ of an $m$-manifold $M$ is a **convex good cover** if every nonempty intersection of finitely many of its members is diffeomorphic to a convex open subset of $\mathbb{R}^m$. The empty cover is allowed for $M = \emptyset$.

1. (Images of small balls) If $\psi : O \to O'$ is a diffeomorphism of open subsets of $\mathbb{R}^m$, $m \ge 1$, and $N \subseteq O$ is compact, there is $\varepsilon_0 > 0$ such that $B(x, \varepsilon) \subseteq O$ and $\psi(B(x, \varepsilon))$ is convex and open for all $x \in N$ and $0 < \varepsilon \le \varepsilon_0$.
2. (Compact manifolds) Every compact manifold has a finite convex good cover.
3. (Other examples) The half-spaces $x_i > 0$ and $x_i < 0$ form one for $\mathbb{R}^n - \{0\}$, $n \ge 1$. Products of members of finite convex good covers of $M$ and $L$ form one for $M \times L$.
4. (Mayer–Vietoris induction) Let $M$ have a finite convex good cover and let $\mathcal{P}$ be a property of open subsets of $M$ which (a) holds for $\emptyset$ and for every open $O \subseteq M$ diffeomorphic to a nonempty convex open subset of $\mathbb{R}^m$, and (b) holds for $O \cup O'$ whenever it holds for $O$, $O'$ and $O \cap O'$. Then $\mathcal{P}(M)$ holds. If $\mathcal{P}$ has been checked only for convex open subsets of $\mathbb{R}^m$, its invariance under diffeomorphisms has to be shown separately.
5. (Finite dimension) If $M$ has a finite convex good cover, for instance if $M$ is compact, every $H^k(M)$ is finite-dimensional.
:::

## 직관

다양체를 차트로 덮는 것만으로는 마이어–비토리스 완전열을 거듭 쓰기에 모자랍니다. 조각 하나하나는 간단해도 두 조각이 겹친 곳의 모양은 아무것이나 될 수 있기 때문입니다. 볼록집합은 몇 개를 겹쳐도 볼록이므로 겹친 곳이 모두 간단합니다.

문제는 볼록하다는 말이 차트에 따라 달라진다는 것입니다. 한 차트에서 공인 것이 다른 차트에서는 찌그러져 보입니다. 그러나 미분동형은 아주 작은 곳에서는 선형사상에 가깝고 선형사상은 공을 볼록한 타원체로 보냅니다. 공이 작을수록 테두리가 더 급하게 굽으므로 차트를 바꾸며 생기는 일정한 휨을 이깁니다. (1)이 이것이고, 콤팩트성은 얼마나 작으면 되는지를 한 수로 정해 줍니다. 그래서 겹친 공들을 그 가운데 하나의 차트로 한꺼번에 보내면 모두 볼록합니다.

이름을 '좋은 덮개'라고만 하지 않은 것은 두 가지 까닭에서입니다. 이 사이트의 다른 강의가 그 말을 다른 뜻으로 쓰고, 다양체를 다루는 책에서는 교집합이 축약가능하거나 $\mathbb{R}^m$과 미분동형이라는 조건으로 정의하기도 합니다. 여기서는 볼록 열린집합이라는 것만 씁니다.

## 증명

:::idea
(1)은 $\psi(B(x, \varepsilon))$을 함수 $h(y) = \lVert \psi^{-1}(y) - x \rVert^2$의 값이 $\varepsilon^2$보다 작은 곳으로 적고 $h$가 $\psi(x)$ 가까이에서 볼록함수임을 이계 판정으로 보인다. (2)는 유한 개의 차트 사이의 좌표변환 모두에 (1)을 써서 공의 반지름 하나를 정한다. (4)는 덮개의 원소의 수에 관한 귀납이다.
:::

:::hint
$\theta = \psi^{-1}$이라 하자. $h$의 둘째 미분은 $2\lVert D\theta(y)v \rVert^2$과, $\theta(y) - x$가 곱해진 항의 합이다. $y$가 $\psi(x)$에 가까우면 어느 쪽이 큰가?
:::

:::hint
(4)에서 덮개가 $O_1, \dots, O_r$이면 $(O_1 \cup \dots \cup O_{r-1}) \cap O_r$는 무엇으로 덮이는가?
:::

:::proof
**(1).** $N = \emptyset$이면 아무 $\varepsilon_0$이나 된다. $N \ne \emptyset$이라 하고 $\theta = \psi^{-1}$, $K = \psi(N)$이라 하자. $K$는 $O'$의 콤팩트 부분집합이므로 [[lebesgue-number-lemma|르베그 수 보조정리]]에 의해 $s_1 > 0$이 있어 모든 $y \in K$에서 $B(y, 2s_1) \subseteq O'$이다.
$$
P = \{y \in \mathbb{R}^m : \operatorname{dist}(y, K) \le s_1\}
$$
은 [[distance-to-a-set|거리 함수]]가 연속이므로 닫혀 있고 유계이므로 [[heine-borel-in-rn|콤팩트]]하며 $O'$에 포함된다. $y \in P$와 [[unit-sphere-in-rn|단위벡터]] $v$에 대하여 $\lVert D\theta(y)v \rVert$는 연속이고 $D\theta(y)$가 가역이므로 양수이다. 콤팩트 집합 $P \times \mathbb{S}^{m-1}$에서 연속함수가 [[extreme-value-theorem-for-compact-spaces|최댓값과 최솟값을 가지므로]] 실수 $c > 0$, $L > 0$, $C \ge 0$이 있어 모든 $y \in P$와 단위벡터 $v$에서
$$
\begin{gathered}
c \le \lVert D\theta(y)v \rVert \le L, \\
\Bigl\lVert \sum_{i,j} v_iv_j\,\frac{\partial^2\theta}{\partial y_i \partial y_j}(y) \Bigr\rVert \le C
\end{gathered}
$$
이다. $0 < s \le s_1$이고 $CLs \le c^2$인 $s$를 하나 정한다.

$x \in N$이라 하고 $B' = B(\psi(x), s)$라 하자. $B' \subseteq P$이고 $B'$은 볼록이므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $y \in B'$이면
$$
\begin{aligned}
\lVert \theta(y) - x \rVert &= \lVert \theta(y) - \theta(\psi(x)) \rVert \\
&\le L\,\lVert y - \psi(x) \rVert \le Ls
\end{aligned}
$$
이다. $B'$에서 $h_x(y) = \lVert \theta(y) - x \rVert^2$으로 두면 단위벡터 $v$에 대하여
$$
\begin{aligned}
&\langle \operatorname{Hess} h_x(y)v, v \rangle \\
&\ = 2\lVert D\theta(y)v \rVert^2 \\
&\quad + 2\Bigl\langle \theta(y) - x, \\
&\qquad\quad \sum_{i,j} v_iv_j\,\frac{\partial^2\theta}{\partial y_i \partial y_j}(y) \Bigr\rangle \\
&\ \ge 2c^2 - 2LsC \ge 0
\end{aligned}
$$
이다. [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $h_x$는 $B'$에서 [[convex-function|볼록함수]]이다. 그러므로 모든 실수 $\varepsilon > 0$에서 $\{y \in B' : h_x(y) < \varepsilon^2\}$은 볼록이다.

이제 $\varepsilon_0$을 정한다. $N$에 대한 르베그 수와 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 근처의 고른 연속]]의 (2)에 의해 $\varepsilon_0 > 0$이 있어, 모든 $x \in N$에서 $B(x, \varepsilon_0) \subseteq O$이고 $\lVert z - x \rVert < \varepsilon_0$이면 $\lVert \psi(z) - \psi(x) \rVert < s$이다. $x \in N$이고 $0 < \varepsilon \le \varepsilon_0$이면 $\psi(B(x, \varepsilon)) \subseteq B'$이므로
$$
\begin{aligned}
&\psi(B(x, \varepsilon)) \\
&\ = \{y \in B' : h_x(y) < \varepsilon^2\}
\end{aligned}
$$
이다. 오른쪽의 $y$는 $\theta(y) \in B(x, \varepsilon)$이고 $y = \psi(\theta(y))$이기 때문이다. 이 집합은 볼록이고, $\psi$가 위상동형사상이므로 열려 있다.

**(2).** $M = \emptyset$이면 정의에 있다. $m = 0$이면 점 하나하나가 열린집합이므로 콤팩트한 $M$은 유한집합이고 한 점 집합 전체가 그런 덮개이다. $m \ge 1$이고 $M \ne \emptyset$이라 하자.

(차트의 준비) $(U, x)$가 차트이고 $C(c, 2\varrho) \subseteq x(U)$인 모든 $c$, $\varrho > 0$에 대한 $x^{-1}(B(c, \varrho))$들은 $M$을 덮는다. [[compact-space|콤팩트]]하므로 유한 개로 덮이고, 그 유한 개마다 차트와 공을 하나씩 정해 $(U_i, x_i)$, $c_i$, $\varrho_i$, $1 \le i \le n$이라 한다. $D_i = x_i^{-1}(C(c_i, 2\varrho_i))$는 콤팩트하고 $M$에서 닫혀 있다.

(반지름) 순서쌍 $(i, j)$마다
$$
\begin{aligned}
O_{ij} &= x_j(U_i \cap U_j), \\
N_{ij} &= x_j(D_i \cap D_j)
\end{aligned}
$$
라 하자. $N_{ij}$는 열린집합 $O_{ij}$의 콤팩트 부분집합이고 $\psi_{ij} = x_i \circ x_j^{-1}$은 $O_{ij}$에서 $x_i(U_i \cap U_j)$로의 미분동형이다. $N_{ij} \ne \emptyset$이면 (1)의 증명과 같이 $s_{ij} > 0$을 잡아
$$
\begin{aligned}
N_{ij}^+ &= \{y \in \mathbb{R}^m : \\
&\quad \operatorname{dist}(y, N_{ij}) \le s_{ij}\}
\end{aligned}
$$
가 $O_{ij}$에 포함되는 콤팩트 집합이게 하고, $\psi_{ij}$와 $N_{ij}^+$에 (1)을 쓴 $\varepsilon_0$을 $\varepsilon_{ij}$라 한다. $\varepsilon > 0$을 모든 $\varrho_j$와 $N_{ij} \ne \emptyset$인 모든 $s_{ij}$, $\varepsilon_{ij}$보다 크지 않게 정한다. 모두 유한 개이다.

$y \in B(c_j, \varrho_j)$에 대하여 $G_j(y) = x_j^{-1}(B(y, \varepsilon))$이라 하자. $B(y, \varepsilon) \subseteq C(c_j, 2\varrho_j)$이므로 $G_j(y) \subseteq D_j$이다. 다음을 보인다.

- (ㄱ) $G_j(y) \cap D_i \ne \emptyset$이면 $G_j(y) \subseteq U_i$이고 $x_i(G_j(y))$는 볼록 열린집합이다.

$z \in B(y, \varepsilon)$이고 $x_j^{-1}(z) \in D_i$이면 $z \in N_{ij}$이므로 $\operatorname{dist}(y, N_{ij}) < \varepsilon \le s_{ij}$이고 $y \in N_{ij}^+$이다. $\varepsilon \le \varepsilon_{ij}$이므로 $B(y, \varepsilon) \subseteq O_{ij}$이고 $x_i(G_j(y)) = \psi_{ij}(B(y, \varepsilon))$은 볼록 열린집합이다.

(덮개) 모든 $G_j(y)$는 $M$을 덮으므로 그 가운데 유한 개로 덮인다. 이것을 $\mathcal{U}$라 하자. $\mathcal{U}$의 원소 $G_{j_1}(y_1), \dots, G_{j_l}(y_l)$의 교집합 $W$가 공집합이 아니라 하고 $i = j_1$이라 하자. $W \subseteq G_{j_1}(y_1) \subseteq D_i$이므로 모든 $G_{j_a}(y_a)$가 $D_i$와 만난다. (ㄱ)에 의해 이들은 모두 $U_i$에 포함되고 $x_i$가 단사이므로
$$
x_i(W) = \bigcap_{a=1}^{l} x_i\bigl(G_{j_a}(y_a)\bigr)
$$
는 볼록 열린집합의 교집합이다. 그러므로 $W$는 $x_i$에 의해 볼록 열린집합과 미분동형이다.

**(3).** (i) 반공간은 볼록이고, 볼록집합의 교집합은 볼록이며, $x \ne 0$이면 어떤 $x_i \ne 0$이다. (ii) $(O_1 \times P_1) \cap \dots \cap (O_l \times P_l)$은 $O_1 \cap \dots \cap O_l$과 $P_1 \cap \dots \cap P_l$의 곱이다. 이것이 공집합이 아니면 두 인자도 그렇고, 볼록 열린집합의 곱은 볼록 열린집합이다.

**(4).** $r \ge 0$에 관한 귀납으로, $M$의 열린집합 $O$가 원소 $r$개 이하인 볼록한 좋은 덮개를 가지면 $\mathcal{P}(O)$가 참임을 보인다. $r = 0$이면 $O = \emptyset$이고, $r = 1$이면 $O$는 공집합이거나 볼록 열린집합과 미분동형이므로 (가)이다. $r \ge 2$이고 $r - 1$까지 참이며 $O$가 $\{O_1, \dots, O_r\}$를 가진다고 하자. $O' = O_1 \cup \dots \cup O_{r-1}$은 원소 $r - 1$개 이하인 그런 덮개를 갖고, $O_r$는 (가)의 경우이다. $O' \cap O_r$는 $O_1 \cap O_r, \dots, O_{r-1} \cap O_r$로 덮이고, 이들의 교집합은 $O_1, \dots, O_r$ 가운데 몇 개의 교집합이므로 이것도 원소 $r - 1$개 이하인 그런 덮개이다. 귀납 가정에 의해 $\mathcal{P}(O')$, $\mathcal{P}(O_r)$, $\mathcal{P}(O' \cap O_r)$가 참이므로 (나)에 의해 $\mathcal{P}(O)$가 참이다.

**(5).** "모든 $k$에서 $H^k(O)$가 유한차원이다"를 $\mathcal{P}(O)$로 한다. (가)는 드람 코호몰로지의 (2)와 (6)에서, (나)는 [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 (7)의 (i)에서 나온다. 콤팩트하면 (2)를 쓴다.
:::

## 예시와 반례

:::example[공의 상이 볼록한 반지름의 한계]
$\psi(x_1, x_2) = (x_1, x_2 + x_1^2)$은 $\mathbb{R}^2$의 미분동형입니다. $\psi(B(0, \varepsilon))$은 $-\varepsilon < y_1 < \varepsilon$에서 두 곡선 $y_2 = y_1^2 \pm \sqrt{\varepsilon^2 - y_1^2}$ 사이입니다. 아래 곡선은 볼록함수의 그래프이고, 위 곡선의 이계도함수는 $2 - \varepsilon^2(\varepsilon^2 - y_1^2)^{-3/2}$이며 가장 큰 값은 $y_1 = 0$에서 $2 - \frac{1}{\varepsilon}$입니다. 그래서 상이 볼록한 것은 정확히 $\varepsilon \le \frac{1}{2}$일 때입니다. 미분동형이라도 큰 공의 상은 볼록하지 않습니다.
:::

:::example[원을 덮는 호]
원을 길이가 같은 짧은 열린 호 세 개로, 이웃한 것끼리 조금씩 겹치게 덮으면 교집합이 호이거나 공집합이므로 볼록한 좋은 덮개입니다. [[de-rham-cohomology-of-spheres|구면의 계산]]에서 쓴 두 호 $\mathbb{S}^1 - \{e_2\}$와 $\mathbb{S}^1 - \{-e_2\}$는 교집합이 두 조각이어서 연결이 아니고, 볼록집합은 연결이므로 볼록한 좋은 덮개가 아닙니다.
:::

:::counterexample[유한한 볼록한 좋은 덮개가 없는 다양체]
$\mathbb{R}^2$에서 $i$가 자연수인 점 $(i, 0)$을 모두 뺀 다양체에서는 $H^1$이 유한차원이 아닙니다. 점 $(i, 0)$이 원점으로 가게 옮겨 당긴 각 형식을 몇 개 골라도 그 류가 일차독립이기 때문입니다. 한 점 가까이로 제한하면 그 점의 것만 완전 형식이 아니고 나머지는 완전 형식이 됩니다. (5)에 의해 이 다양체에는 유한한 볼록한 좋은 덮개가 없습니다. 콤팩트라는 가정을 그냥 버릴 수는 없습니다.
:::

## 확인 질문

:::check[(4)를 쓸 때 (나)의 교집합 $O \cap O'$에 대한 가정이 왜 필요한가? 덮개의 원소 둘의 교집합만 보면 안 되는가?]
귀납의 걸음에서 $O$는 덮개의 원소 여럿의 합집합입니다. 이때 $O \cap O'$은 덮개의 원소의 교집합 하나가 아니라 여럿의 합집합이고, 대개 볼록집합과 미분동형이 아닙니다. 그래서 그 경우도 귀납 가정에서 얻어야 합니다.
:::

:::check[콤팩트한 $M$의 유한한 볼록한 좋은 덮개가 원소 하나로 될 수 있는가? $m \ge 1$이고 $M \ne \emptyset$이라 하자.]
없습니다. 그러면 $M$이 $\mathbb{R}^m$의 볼록 열린집합과 미분동형이고, 공집합이 아닌 콤팩트 집합이 $\mathbb{R}^m$의 열린집합일 수는 없습니다. 콤팩트하면 첫째 좌표가 최댓값을 갖는 점이 있는데, 열린집합에서는 그 점 가까이에 첫째 좌표가 더 큰 점이 있습니다.
:::
