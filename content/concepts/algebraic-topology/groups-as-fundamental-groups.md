---
title: 유한 표시를 갖는 군과 기본군
title_en: Finitely Presented Groups as Fundamental Groups
aliases: [기본군으로 나타나는 군, 유한 표시 군의 실현, 모든 유한군은 기본군이다, realizing groups as fundamental groups, presentation complex, finitely presented group as a fundamental group]
kind: theorem
field: algebraic-topology
msc: ["57M05", "20F05", "55Q05"]
level: undergrad
summary: 생성원과 관계가 유한 개인 표시마다, 그 표시로 정한 군을 기본군으로 갖는 콤팩트하고 경로연결인 공간을 유클리드 공간 안에 만든다. 생성원마다 원을 하나씩 놓은 쐐기공간에서 시작하여, 관계 하나마다 좌표를 셋 늘리면서 원판을 하나씩 붙인다. 특히 모든 유한군은 이런 공간의 기본군과 동형이다.
requires: [set, subset, set-operations, function, image-and-preimage, function-composition, injective-surjective-bijective, finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, topological-space, closed-set, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, homeomorphism, metric-space-is-hausdorff, hausdorff-space, compact-space, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, quotient-map, universal-property-of-quotient-maps, path-connected-space, continuous-image-of-path-connected, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, compact-subsets-of-complex-plane, continuity-of-complex-operations, circle-from-interval, real-function-space, euclidean-metric-on-rn, continuity-of-maps-into-rn, heine-borel-in-rn, path-homotopy, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, fundamental-group-of-circle, fundamental-group-of-a-product, fundamental-group-of-a-wedge-of-circles, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, order-of-an-element, number-groups, external-direct-product, normal-closure, free-group, universal-property-of-free-groups, free-basis-of-a-group, group-presentation, presentations-of-abelian-group-examples, every-group-has-a-presentation, attaching-a-disk, circle-with-a-disk-attached]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.12 와 그 증명, 그 뒤의 문장, p. 14; 7.14 소절 Cayley tables, Cayley graphs, and Cayley complexes, pp. 23–24"
    checked: original
    note: "출처는 모든 군 G 에 대하여 π₁(X_G) ≅ G 인 2차원 CW 복합체 X_G 가 있다고 진술하고, 표시를 하나 골라 생성원마다 원을 하나씩 둔 쐐기공간에 관계를 따라 2차원 원판을 붙인다. 이 항목은 생성원과 관계가 유한 개일 때만 다루는 대신, 공간을 유클리드 공간의 콤팩트 부분집합으로 얻는다. 원판을 하나씩 붙이는 귀납과 좌표를 늘리는 식은 이 자리의 출처 증명에 없다. 7.14 소절은 같은 공간을 군의 표시에서 다시 만들고, Example 7.15 에서 C₂ = ⟨a | a²⟩ 이면 그 공간이 ℝP² 라고 적는다. Corollary 4.12 뒤의 문장은 두 군의 자유곱에는 두 공간의 쐐기공간이 대응한다고 적는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.11 뒤의 문단, p. 13"
    checked: original
    note: "출처는 어떤 군이 공간의 기본군으로 나타나는지 묻고, 원과 원에 원판을 붙인 공간의 곱으로 모든 유한생성 아벨군을 얻는다고 적는다. 예시 '$\\mathbb{Z}_2 \\times \\mathbb{Z}$를 기본군으로 갖는 공간'의 끝에 적은 곱공간이 그 한 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^N$과 그 원소의 $k$에서의 값 $x_k$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]], 위상은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 것이다. $D = \{z \in \mathbb{C} : |z| \le 1\}$, $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$이고 $e_0(s) = \exp(2\pi i s)$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수이다. "원판을 붙인 공간"은 [[attaching-a-disk|원판을 붙인 공간의 기본군]], 표시와 $\widehat{\varphi}$는 [[group-presentation|생성원과 관계로 정한 군]]과 [[universal-property-of-free-groups|자유군의 보편 성질]]의 것이다. 유한 표시를 갖는 군은 생성원과 관계가 모두 유한 개인 표시를 갖는 군이다.

**원판을 붙일 자리.** $N$이 자연수이고 $X$가 $\mathbb{R}^N$의 콤팩트하고 경로연결인 부분집합이며 $f : \mathbb{T} \to X$가 연속이라 하자. $x \in X$에 대하여 $\iota_0(x) \in \mathbb{R}^{N+3}$을, $1 \le k \le N$이면 $k$에서의 값이 $x_k$이고 나머지 세 값이 $0$인 원소라 하고, $X^0 = \iota_0(X)$로 둔다. $z \in D$에 대하여 $q_f(z) \in \mathbb{R}^{N+3}$을 다음 값을 갖는 원소라 한다.
$$
\begin{aligned}
q_f(z)_k &= |z|\,f\Bigl(\frac{z}{|z|}\Bigr)_k \\
&\qquad (1 \le k \le N), \\
q_f(z)_{N+1} &= 1 - |z|, \\
q_f(z)_{N+2} &= (1 - |z|)\operatorname{Re} z, \\
q_f(z)_{N+3} &= (1 - |z|)\operatorname{Im} z
\end{aligned}
$$
$z = 0$이면 처음 $N$개의 값은 $0$으로 한다. 끝으로 $X^f = X^0 \cup q_f(D)$로 둔다.

다음이 성립한다.

1. (좌표를 늘려 원판 붙이기)
   - (i) $\iota_0$은 $X$에서 $X^0$으로의 위상동형사상이고, 모든 $z \in \mathbb{T}$에서 $q_f(z) = \iota_0(f(z))$이다.
   - (ii) $X^f$는 $\mathbb{R}^{N+3}$의 콤팩트하고 경로연결인 부분집합이고, $q_f$를 따라 $X^0$에 원판을 붙인 공간이다.
   - (iii) $\pi_1(X, f(1))$이 $\varphi : S \to \pi_1(X, f(1))$로 표시 $\langle S \mid R \rangle$을 갖고 $w \in F(S)$가 $\widehat{\varphi}(w) = [f \circ e_0]$을 만족하면, $\pi_1(X^f, \iota_0(f(1)))$은 $(\iota_0)_* \circ \varphi$로 표시 $\langle S \mid R \cup \{w\} \rangle$을 갖는다. 여기서 $(\iota_0)_*$는 $\iota_0$을 $X$에서 $X^f$로의 함수로 보았을 때의 준동형이다.
2. (표시의 실현) $S$가 원소가 $n$개인 유한집합이고 $R \subseteq F(S)$가 원소가 $m$개인 유한집합이라 하자($n = 0$이나 $m = 0$이어도 된다). $n \ge 1$이면 $N = 2n + 3m$, $n = 0$이면 $N = 1 + 3m$이라 하자. 그러면 $\mathbb{R}^N$의 콤팩트하고 경로연결인 부분집합 $X$와 점 $x_0 \in X$와 함수 $\varphi : S \to \pi_1(X, x_0)$이 있어, $\pi_1(X, x_0)$은 $\varphi$로 표시 $\langle S \mid R \rangle$을 갖는다.
3. (유한 표시를 갖는 군) $G$가 유한 표시를 갖는 군이면, 자연수 $N$과 $\mathbb{R}^N$의 공집합이 아니고 콤팩트하며 경로연결인 부분집합 $X$가 있어 모든 $x \in X$에서 $\pi_1(X, x) \cong G$이다. 특히 모든 유한군 $G$에 대하여 그런 $N$과 $X$가 있다.
:::

:::english
Write $D$ and $\mathbb{T}$ for the closed unit disk and the unit circle in $\mathbb{C}$, and let $e_0(s) = \exp(2\pi i s)$ for $s \in [0, 1]$. A finitely presented group is a group with a presentation having finitely many generators and finitely many relations.

**Room for a disk.** Let $N$ be a positive integer, let $X$ be a compact path-connected subset of $\mathbb{R}^N$, and let $f : \mathbb{T} \to X$ be continuous. For $x \in X$ let $\iota_0(x) \in \mathbb{R}^{N+3}$ have the same first $N$ coordinates as $x$ and the last three equal to $0$, and let $X^0 = \iota_0(X)$. For $z \in D$ let $q_f(z) \in \mathbb{R}^{N+3}$ be the point with coordinates $|z| f(z/|z|)_k$ for $1 \le k \le N$ (read as $0$ if $z = 0$), followed by $1 - |z|$, $(1 - |z|)\operatorname{Re} z$, $(1 - |z|)\operatorname{Im} z$. Let $X^f = X^0 \cup q_f(D)$.

The following hold.

1. (Attaching a disk by adding coordinates)
   - (i) $\iota_0$ is a homeomorphism from $X$ to $X^0$, and $q_f(z) = \iota_0(f(z))$ for all $z \in \mathbb{T}$.
   - (ii) $X^f$ is a compact path-connected subset of $\mathbb{R}^{N+3}$, and it is obtained by attaching a disk to $X^0$ along $q_f$.
   - (iii) If $\pi_1(X, f(1))$ has the presentation $\langle S \mid R \rangle$ via $\varphi$ and $w \in F(S)$ satisfies $\widehat{\varphi}(w) = [f \circ e_0]$, then $\pi_1(X^f, \iota_0(f(1)))$ has the presentation $\langle S \mid R \cup \{w\} \rangle$ via $(\iota_0)_* \circ \varphi$, where $\iota_0$ is regarded as a map from $X$ to $X^f$.
2. (Realizing a presentation) Let $S$ be a finite set with $n$ elements and let $R \subseteq F(S)$ be a finite set with $m$ elements, where $n = 0$ or $m = 0$ is allowed. Let $N = 2n + 3m$ if $n \ge 1$, and $N = 1 + 3m$ if $n = 0$. Then there are a compact path-connected subset $X$ of $\mathbb{R}^N$, a point $x_0 \in X$ and a function $\varphi : S \to \pi_1(X, x_0)$ such that $\pi_1(X, x_0)$ has the presentation $\langle S \mid R \rangle$ via $\varphi$.
3. (Finitely presented groups) If $G$ is a finitely presented group, then there are a positive integer $N$ and a nonempty compact path-connected subset $X$ of $\mathbb{R}^N$ such that $\pi_1(X, x) \cong G$ for all $x \in X$. In particular this holds for every finite group $G$.
:::

## 직관

지금까지는 공간을 먼저 놓고 그 기본군을 구했습니다. 이 항목은 거꾸로 갑니다. 군을 먼저 정하고 그것을 기본군으로 갖는 공간을 만듭니다.

표시는 만드는 법을 적은 설명서로 읽을 수 있습니다. 생성원 하나마다 원을 하나씩 놓고 한 점에서 묶습니다. 이 쐐기공간의 기본군은 관계가 없는 자유군입니다. 관계 하나는 원들을 어떤 차례로 도는 경로 하나입니다. 그 경로를 테두리로 하는 원판을 붙이면 그 경로가 줄어들 수 있게 되고, [[attaching-a-disk|원판을 붙인 공간의 기본군]]에 의해 관계가 정확히 하나 늘어납니다. 관계의 수만큼 되풀이하면 됩니다.

유클리드 공간 안에서 이 일을 하려면 새 원판이 이미 있는 것과 부딪히지 않아야 합니다. 그래서 원판을 붙일 때마다 좌표를 셋 늘립니다. 새 좌표 $1 - |z|$는 원판의 안쪽을 원래 공간에서 띄워 놓고, 나머지 두 좌표는 원판의 점들끼리 겹치지 않게 합니다. 셋 모두 테두리에서는 $0$이므로 테두리는 원래 공간에 놓입니다. 좌표를 아끼는 것은 이 정리의 관심이 아닙니다. 예를 들어 표시 $\langle a \mid a^2 = 1 \rangle$에서 이 방법은 $\mathbb{R}^5$의 공간을 주지만, [[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 $\mathbf{M}_2$는 실수 좌표 넷으로 적히는 $\mathbb{C} \times \mathbb{C}$ 안에 있습니다.

## 증명

:::idea
$q_f$의 안쪽 점은 $N + 1$째 좌표가 양수이고 그 좌표에서 $|z|$를, 이어 $z$를 되찾을 수 있으므로 원판을 붙인 공간의 조건이 성립한다. 그다음 관계의 개수에 대한 귀납으로, 쐐기공간에 원판을 하나씩 붙인다.
:::

:::hint
$q_f$가 $z = 0$에서 연속인 것을 보이려면 $f$의 어떤 성질이 필요한가?
:::

:::hint
$\widehat{\varphi}(r)$는 $x_0$에서의 닫힌 연속 경로의 경로류이다. 이 경로를 원에서 나가는 함수로 바꾸려면 어떤 사상의 보편 성질을 쓰는가?
:::

:::hint
생성원이 없으면 원의 쐐기공간 대신 무엇에서 시작하는가? 그때 관계는 무엇일 수 있는가?
:::

:::proof
$\mathbb{R}^N$은 거리공간이므로 그 부분집합은 모두 하우스도르프 공간이다.

**(1)의 증명.** (i) $\iota_0$은 성분마다 연속이고 단사이며 $X$가 콤팩트하므로 $X^0$으로의 위상동형사상이고 $X^0$은 콤팩트하다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (ii)). $|z| = 1$이면 $q_f(z)$의 처음 $N$개의 값은 $f(z)_k$이고 나머지는 $0$이다.

(ii) *$q_f$는 연속이다.* 끝의 세 성분은 $D$에서 연속이고, 처음 $N$개의 성분은 $D - \{0\}$에서 연속이다. $X$는 콤팩트하므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 유계이고, 모든 $x \in X$와 $k$에서 $|x_k| \le M$인 실수 $M$이 있다. $1 \le k \le N$이면 $|q_f(z)_k| \le M|z|$이므로 처음 $N$개의 성분은 $0$에서도 연속이다. 따라서 $q_f$는 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]).

*원판을 붙인 공간이다.* $X^f$는 하우스도르프 공간이다. $X^0$은 콤팩트하므로 $X^f$의 닫힌집합이고([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]), $X$와 위상동형이므로 경로연결이다. (i)에 의해 $q_f(\mathbb{T}) \subseteq X^0$이다. $|z| < 1$이면 $q_f(z)$의 $N + 1$째 값 $1 - |z|$가 $0$이 아니므로 $q_f(z) \notin X^0$이다. 따라서 $X^f - X^0 = q_f(B(0, 1))$이다. $|z| < 1$, $|z'| < 1$이고 $q_f(z) = q_f(z')$이면 $N + 1$째 값에서 $|z| = |z'|$이고, 끝의 두 값을 $1 - |z|$로 나누면 $z = z'$이다. 그러므로 $X^f$는 $q_f$를 따라 $X^0$에 원판을 붙인 공간이고, 원판을 붙인 공간의 (1)의 (iv)와 (2)의 (i)에 의해 콤팩트하고 경로연결이다.

(iii) $\iota_0$을 $X$에서 $X^0$으로의 위상동형사상으로 본 것을 $\iota'$이라 하자. $\iota'_* : \pi_1(X, f(1)) \to \pi_1(X^0, \iota_0(f(1)))$은 동형사상이므로 뒤의 군은 $\iota'_* \circ \varphi$로 표시 $\langle S \mid R \rangle$을 갖는다. $\iota'_* \circ \varphi$가 정하는 준동형은 $\iota'_* \circ \widehat{\varphi}$이고, 이것은 $w$를
$$
\iota'_*([f \circ e_0]) = [\iota' \circ f \circ e_0] = [q_f \circ e_0]
$$
으로 보낸다. $q_f(1) = \iota_0(f(1))$이므로 원판을 붙인 공간의 (4)에 의해 주장이 성립한다.

**(2)의 증명.** $S$를 고정하고 $m$에 대한 귀납으로 보인다.

*$m = 0$.* $n = 0$이면 $X$를 $\mathbb{R}^1$의 영벡터 하나로 이루어진 집합으로 한다. 한 점 공간의 기본군은 원소가 하나이고, $S = \emptyset$이므로 이 군은 표시 $\langle \emptyset \mid \ \rangle$을 갖는다. $n \ge 1$이면 $S$의 원소를 $s_1, \dots, s_n$으로 늘어놓자. [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 (7)에 의해 $\mathbf{W}_n$에서 $\mathbb{R}^{2n}$의 콤팩트 부분집합 $X$로의 위상동형사상 $\theta$가 있다. $\mathbf{W}_n$이 경로연결이므로 $X$도 그렇다. $x_0 = \theta(b_n)$, $\varphi(s_k) = \theta_*(a_k)$라 하자. 그 항목의 (4)에 의해 $a_1, \dots, a_n$은 서로 다르고 $\{a_1, \dots, a_n\}$은 자유 기저이므로 $\theta_*$로 옮긴 것도 그렇다. 따라서 $\varphi$는 단사이고 $\varphi(S)$는 $\pi_1(X, x_0)$의 자유 기저이며, [[free-basis-of-a-group|자유 기저]]의 (3)에 의해 $\widehat{\varphi}$는 동형사상이다. 그 핵은 $\{\varepsilon\} = \operatorname{Ncl}(\emptyset)$이므로 표시 $\langle S \mid \ \rangle$을 갖는다.

*$m$에서 $m + 1$로.* $R$의 원소가 $m + 1$개라 하자. $r \in R$을 하나 잡고 $R_0 = R - \{r\}$이라 하자. 귀납 가정에 의해 $R_0$에 대한 $N$, $X \subseteq \mathbb{R}^N$, $x_0$, $\varphi$가 있다. $\widehat{\varphi}(r) \in \pi_1(X, x_0)$을 나타내는 닫힌 연속 경로 $\gamma$를 하나 잡자. $\gamma(0) = \gamma(1)$이고 $e_0 : [0, 1] \to \mathbb{T}$는 두 끝에서만 같은 값을 갖는 몫사상이므로(닫힌구간의 두 끝을 붙인 원의 (2), (3)), [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $f \circ e_0 = \gamma$인 연속함수 $f : \mathbb{T} \to X$가 있다. $f(1) = \gamma(0) = x_0$이고 $\widehat{\varphi}(r) = [f \circ e_0]$이다. (1)의 (iii)을 $w = r$에 쓰면 $\pi_1(X^f, \iota_0(x_0))$은 표시 $\langle S \mid R_0 \cup \{r\} \rangle = \langle S \mid R \rangle$을 갖는다. $X^f \subseteq \mathbb{R}^{N+3}$은 (1)의 (ii)에 의해 콤팩트하고 경로연결이며, $N + 3$은 $m + 1$에 대한 값이다.

**(3)의 증명.** $G$가 표시 $\langle S \mid R \rangle$을 갖고 $S$와 $R$이 유한집합이라 하자. (2)의 $X$와 $x_0$에서 $\pi_1(X, x_0) \cong \langle S \mid R \rangle \cong G$이다. $X$는 경로연결이므로 [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 모든 $x \in X$에서 $\pi_1(X, x) \cong G$이다. 유한군은 유한 표시를 갖는 군이다([[every-group-has-a-presentation|모든 군은 표시를 갖는다]]의 (3)).
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}$를 기본군으로 갖는 공간]
$\mathbb{Z}_2 \times \mathbb{Z}$는 표시 $\langle a, b \mid a^2 = 1,\ ab = ba \rangle$를 갖습니다. 생성원이 둘이므로 $\mathbb{R}^4$에 놓인 두 원의 쐐기공간에서 시작합니다. 첫째 원을 두 바퀴 도는 경로를 테두리로 하여 원판을 붙이면 $\mathbb{R}^7$의 공간이 되고, 두 원을 $a$, $b$, $a^{-1}$, $b^{-1}$의 차례로 도는 경로를 테두리로 하여 원판을 하나 더 붙이면 $\mathbb{R}^{10}$의 공간이 됩니다. $N = 2 \cdot 2 + 3 \cdot 2 = 10$입니다.

같은 군을 기본군으로 갖는 공간은 이것 말고도 있습니다. [[circle-with-a-disk-attached|원에 원판을 n바퀴로 붙인 공간]]의 $\mathbf{M}_2$와 원 $\mathbb{T}$의 곱공간도 그렇습니다. [[fundamental-group-of-a-product|곱공간의 기본군]]은 두 기본군의 직곱과 동형이기 때문입니다.
:::

:::example[관계가 이미 항등원일 때]
$S = \{a\}$이고 $R = \{\varepsilon\}$이면 관계는 빈 곱이고 군은 $\mathbb{Z}$와 동형입니다. 이때도 원판을 붙입니다. $\gamma$를 상수 연속 경로로 잡으면 $f$는 상수함수이고, 원판의 테두리 전체가 원의 한 점으로 모입니다. 결과는 원의 한 점에 속이 빈 물방울이 하나 달린 공간이고, 기본군은 원의 기본군과 동형입니다. $S = \emptyset$이면 $F(S) = \{\varepsilon\}$이므로 $R$은 $\emptyset$이거나 $\{\varepsilon\}$이고, 두 경우의 공간은 한 점과 물방울입니다.
:::

:::counterexample[좌표를 늘리지 않고 붙인 원판]
$\mathbb{R}^2$에 놓인 단위원 $X$에서 $f$가 원을 두 바퀴 돈다고 합시다. $q_f$의 처음 두 좌표만 써서 $z$를 $|z|f(z/|z|)$로 보내면, 상은 단위원판 전체이고 원점이 아닌 점마다 원판의 점 둘이 겹칩니다. 단위원판의 기본군은 자명군이지만, 표시 $\langle a \mid a^2 = 1 \rangle$로 정한 군은 원소가 둘입니다. 늘린 좌표가 없으면 안쪽에서 단사라는 조건이 깨집니다.
:::

## 확인 질문

:::check[같은 군을 정하는 두 표시에서 만든 공간은 늘 위상동형인가?]
그렇지 않습니다. $\langle \emptyset \mid \ \rangle$과 $\langle a \mid a = 1 \rangle$은 둘 다 자명군을 정합니다. 앞의 것에서는 한 점이 나옵니다. 뒤의 것에서는 원에 원판을 붙인 공간이 나오고, 이것은 점이 무한히 많으므로 한 점과 위상동형이 아닙니다. 두 공간의 기본군은 모두 자명군입니다.
:::

:::check[증명의 귀납 단계에서 $\gamma$를 다르게 잡으면 공간 $X^f$가 달라질 수 있다. 결론에는 왜 영향이 없는가?]
$\gamma$는 $\widehat{\varphi}(r)$라는 경로류 안에서만 고릅니다. (1)의 (iii)은 $[f \circ e_0]$이 어떤 경로류인지만 쓰므로, 같은 경로류의 어느 경로를 잡아도 $\pi_1(X^f, \iota_0(x_0))$은 같은 표시를 갖습니다.
:::
