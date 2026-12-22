---
title: 부분군이 정하는 피복
title_en: The Covering Space Determined by a Subgroup
aliases: [부분군이 정하는 피복 공간, 피복 공간의 존재, 경로 동치류로 만든 피복 공간, existence of covering spaces, covering space associated with a subgroup]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: X 가 경로연결이고 국소 경로연결이며 반국소 단일연결이면, 기본군의 부분군 H 마다 유도 준동형의 상이 H 인 경로연결 피복 공간이 있다. 그 점은 밑점에서 시작하는 연속 경로를 끝점이 같고 한쪽으로 갔다가 다른 쪽으로 돌아온 경로류가 H 에 드는 것끼리 묶은 동치류이다. 경로연결이고 국소 경로연결인 공간에서 모든 부분군에 이런 피복 공간이 있는 것은 정확히 반국소 단일연결일 때이다.
requires: [set, subset, power-set, function, injective-surjective-bijective, inverse-function, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, family-of-sets, absolute-value, interval, group, subgroup, left-coset, topological-space, neighborhood, basis-for-a-topology, standard-topology-on-reals, subspace-topology, continuous-map, homeomorphism, continuous-path, path-connected-space, locally-path-connected-space, path-homotopy, groupoid-laws-for-paths, fundamental-group, induced-homomorphism, simply-connected-space, unit-circle-parametrization, fundamental-group-of-circle, hausdorff-space, covering-map, path-lifting, lifting-correspondence, exponential-covering-of-circle, open-connected-sets-are-path-connected, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, semilocally-simply-connected-space]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Definition 7.1 뒤의 문단, p. 18; Lemma 7.3 과 그 증명, p. 19; (7.5)와 그 뒤 문단, Corollary 7.6, p. 19; Corollary 7.10 뒤의 Covering spaces of the circle 문단, pp. 20–21"
    checked: original
    note: "출처 Lemma 7.3 은 X 가 국소 경로연결이고 반국소 단일연결일 때(그 절은 경로연결도 가정한다) X 의 기본 준군에서 집합의 범주로 가는 함자 F 마다 섬유의 합집합 Y(F) 에 위상을 주어 피복 공간을 만든다. 증명은 경로연결이고 줄어드는 조건을 만족하는 근방 U 에서 U × F(x) → p⁻¹(U) 가 전단사라는 것으로 x 위의 점 y 마다 집합 (U, y) 를 정하고, 이것들이 위상의 기저라는 것은 'The sets (U, y) then form a basis for a topology on Y.' 라고 적는다. 기저의 교집합 조건을 확인하는 계산은 적혀 있지 않다. 출처는 단일연결인 피복 공간을 F = π(X)(x₀, −), 곧 x₀ 에서 시작하는 경로류 전체로 얻는다. 이 항목은 함자를 쓰지 않고 연속 경로의 동치류로 Y_H 를 만들며, 집합 U[γ] 가 출처의 (U, y) 에 해당한다. H = {e} 일 때가 출처의 F = π(X)(x₀, −) 이다. (4)와 (5)는 출처가 (7.5) 로 얻는 것을 들어올림의 식으로 직접 보인 것이다. (6)의 (ii)는 Corollary 7.6 과 그 증명의 둘째 문단이다. 예시 '원 위의 $Y_H$'의 피복 공간들은 원을 다룬 문단의 nℤ\\ℝ → ℤ\\ℝ 이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 정리 Group theory via covering spaces, topology/cover-project.tex:663–675"
    checked: original
    note: "출처는 'locally connected, semi-locally simply connected' 인 공간에서 π₁(B) 의 부분군마다 E 가 경로연결인 피복 p : E → B 가 동형을 빼고 하나씩 있고 그 부분군이 p_♯ 의 상이라고 증명 없이 적는다. (5)는 그 가운데 있다는 쪽이다. 이 항목은 국소 연결이 아니라 국소 경로연결을 가정한다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 12, p. 9"
    checked: original
    note: "출처의 가정은 이 항목과 같이 경로연결, 국소 경로연결, 반국소 단일연결이다. 부분군마다 피복 공간이 있다는 것을 분류의 일부로 증명 없이 적고 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]], 닫힌 연속 경로와 기본군은 [[fundamental-group]]의 것이다. 피복 사상과 판의 족은 [[covering-map|피복 사상]], "$y$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1), 유도 준동형은 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]], 반국소 단일연결 공간과 집합족 $\mathcal{G}_X$, "$U$ 안의 연속 경로"는 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 것이다. 동치류와 몫집합은 [[equivalence-class]]와 [[operation-on-equivalence-classes|동치류 위의 연산]], 위상의 기저는 [[basis-for-a-topology|위상의 기저와 생성된 위상]], 부분군은 [[subgroup|부분군]], 오른쪽 잉여류는 [[left-coset|잉여류]]의 (7)의 것이다.

아래에서 $X$는 경로연결이고 국소 경로연결이며 반국소 단일연결인 위상공간이고, $x_0 \in X$이며, $H$는 $\pi_1(X, x_0)$의 부분군이다. $c$는 $x_0$의 상수 연속 경로이다. 이 가정은 (5)까지 쓰고 (6)에서는 가정을 다시 적는다.

**집합 $Y_H$.** $x_0$에서 시작하는 $X$의 연속 경로 전체의 집합을 $\mathcal{A}$로 쓴다. $\mathcal{A} \subseteq \mathscr{P}([0, 1] \times X)$이다. $\mathcal{A}$ 위의 관계 $R_H$를 다음으로 정한다. $\gamma, \delta \in \mathcal{A}$에 대하여 $\gamma\, R_H\, \delta$인 것은 정확히
$$
\gamma(1) = \delta(1) \ \text{이고} \ [\gamma \ast \delta^-] \in H
$$
일 때이다. $\gamma(1) = \delta(1)$이면 $\gamma \ast \delta^-$는 $x_0$에서의 닫힌 연속 경로이므로 이 조건은 뜻이 있다. 아래 (1)에 의해 $R_H$는 동치관계이다. $\gamma$의 동치류를 $[\gamma]_H$로, 동치류 전체의 집합을 $Y_H$로 쓴다. $Y_H \subseteq \mathscr{P}(\mathcal{A})$이다. 또
$$
p_H([\gamma]_H) = \gamma(1), \qquad y_H = [c]_H
$$
로 둔다.

1. (동치관계) $R_H$는 $\mathcal{A}$ 위의 동치관계이고, $p_H : Y_H \to X$는 함수이며 $p_H(y_H) = x_0$이다. 또 다음이 성립한다.
   - (i) $\gamma, \delta \in \mathcal{A}$가 경로 호모토픽이면 $[\gamma]_H = [\delta]_H$이다.
   - (ii) $\gamma, \gamma' \in \mathcal{A}$이고 $[\gamma]_H = [\gamma']_H$이며 $\delta$가 $\gamma(1)$에서 시작하는 $X$의 연속 경로이면, $[\gamma \ast \delta]_H = [\gamma' \ast \delta]_H$이다.
   - (iii) $\gamma$, $\delta$가 $x_0$에서의 닫힌 연속 경로이면, $[\gamma]_H = [\delta]_H$인 것은 정확히 두 오른쪽 잉여류 $H[\gamma]$와 $H[\delta]$가 같을 때이다. 특히 $[\gamma]_H = y_H$인 것은 정확히 $[\gamma] \in H$일 때이다.
2. (위상) $U \in \mathcal{G}_X$이고 $\gamma \in \mathcal{A}$이며 $\gamma(1) \in U$일 때
   $$
   \begin{aligned}
   U[\gamma] = \{&[\gamma \ast \delta]_H : \\
   &\delta \text{는 } \gamma(1) \text{에서 시작하는} \\
   &U \text{ 안의 연속 경로}\}
   \end{aligned}
   $$
   로 둔다. (1)의 (ii)에 의해 이 집합은 $U$와 $[\gamma]_H$만으로 정해진다. 이런 $U[\gamma]$ 전체의 집합족 $\mathcal{B}_H$는 $Y_H$ 위의 위상의 기저이다. $Y_H$에는 $\mathcal{B}_H$가 생성한 위상을 준다.
3. (피복 사상) $p_H : Y_H \to X$는 피복 사상이다. 자세히는, $X$의 모든 점은 $\mathcal{G}_X$의 어떤 원소에 들고, $U \in \mathcal{G}_X$이면 $\{U[\gamma] : \gamma \in \mathcal{A},\ \gamma(1) \in U\}$는 $p_H$에 대하여 $U$ 위의 판의 족이다.
4. (들어올림) $\gamma \in \mathcal{A}$라 하고, $t \in [0, 1]$마다 $s$에서의 값이 $\gamma(ts)$인 연속 경로를 $\gamma_t \in \mathcal{A}$라 하자. $y_H$에서 시작하는 $\gamma$의 $p_H$를 통한 들어올림은 $t$에서의 값이 $[\gamma_t]_H$인 함수 $[0, 1] \to Y_H$이다. 그 끝점은 $[\gamma]_H$이다. 특히 $a = [\gamma] \in \pi_1(X, x_0)$이면 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 $y_H \cdot a$는 $[\gamma]_H$이다.
5. (경로연결과 부분군) $Y_H$는 경로연결 공간이고
   $$
   (p_H)_*(\pi_1(Y_H, y_H)) = H
   $$
   이다.
6. (필요조건과 충분조건) $X$가 경로연결이고 국소 경로연결인 위상공간이며 $x_0 \in X$라 하자. $\pi_1(X, x_0)$의 부분군 $K$에 대하여, $Y$가 경로연결이고 $p(y) = x_0$이며 $p_*(\pi_1(Y, y)) = K$인 피복 사상 $p : Y \to X$와 점 $y \in Y$가 있을 때 "$K$를 주는 피복이 있다"고 하자.
   - (i) $X$가 반국소 단일연결이면 $\pi_1(X, x_0)$의 모든 부분군 $K$에 대하여 $K$를 주는 피복이 있다.
   - (ii) 항등원 하나로 이루어진 부분군을 주는 피복이 있으면 $X$는 반국소 단일연결이다. 따라서 모든 부분군 $K$에 대하여 $K$를 주는 피복이 있는 것은 정확히 $X$가 반국소 단일연결일 때이다.
   - (iii) $K = \pi_1(X, x_0)$이면 $X$가 반국소 단일연결이 아니어도 $K$를 주는 피복이 있다. 항등함수 $i_X$와 점 $x_0$이 그렇다.
:::

:::english
Paths, constant paths, reversed paths, concatenations, path homotopies, path classes, loops, fundamental groups, covering maps, families of sheets, lifts, induced homomorphisms, path-connected, locally path-connected and semilocally simply connected spaces, the family $\mathcal{G}_X$, equivalence classes, bases for a topology and right cosets are as in the corresponding entries.

Below, $X$ is a path-connected, locally path-connected and semilocally simply connected space, $x_0 \in X$, and $H$ is a subgroup of $\pi_1(X, x_0)$; $c$ is the constant path at $x_0$. These assumptions hold up to (5); in (6) the assumptions are stated again.

**The set $Y_H$.** Let $\mathcal{A}$ be the set of all paths of $X$ starting at $x_0$. Define a relation $R_H$ on $\mathcal{A}$ by: $\gamma\, R_H\, \delta$ exactly when $\gamma(1) = \delta(1)$ and $[\gamma \ast \delta^-] \in H$. By (1) this is an equivalence relation. Write $[\gamma]_H$ for the class of $\gamma$, $Y_H$ for the set of all classes, and put $p_H([\gamma]_H) = \gamma(1)$, $y_H = [c]_H$.

1. (Equivalence relation) $R_H$ is an equivalence relation on $\mathcal{A}$, $p_H : Y_H \to X$ is a function and $p_H(y_H) = x_0$. Moreover: (i) if $\gamma, \delta \in \mathcal{A}$ are path homotopic then $[\gamma]_H = [\delta]_H$; (ii) if $[\gamma]_H = [\gamma']_H$ and $\delta$ is a path starting at $\gamma(1)$, then $[\gamma \ast \delta]_H = [\gamma' \ast \delta]_H$; (iii) if $\gamma$, $\delta$ are loops at $x_0$, then $[\gamma]_H = [\delta]_H$ exactly when the right cosets $H[\gamma]$ and $H[\delta]$ are equal. In particular $[\gamma]_H = y_H$ exactly when $[\gamma] \in H$.
2. (Topology) For $U \in \mathcal{G}_X$ and $\gamma \in \mathcal{A}$ with $\gamma(1) \in U$ let $U[\gamma]$ be the set of all $[\gamma \ast \delta]_H$, where $\delta$ is a path in $U$ starting at $\gamma(1)$. By (1)(ii) it depends only on $U$ and $[\gamma]_H$. The family $\mathcal{B}_H$ of all such sets is a basis for a topology on $Y_H$, and $Y_H$ is given the topology it generates.
3. (Covering map) $p_H : Y_H \to X$ is a covering map. In detail, every point of $X$ lies in some element of $\mathcal{G}_X$, and for $U \in \mathcal{G}_X$ the family $\{U[\gamma] : \gamma \in \mathcal{A},\ \gamma(1) \in U\}$ is a family of sheets over $U$ with respect to $p_H$.
4. (Lifts) Let $\gamma \in \mathcal{A}$ and, for $t \in [0, 1]$, let $\gamma_t \in \mathcal{A}$ be the path with value $\gamma(ts)$ at $s$. The lift of $\gamma$ through $p_H$ starting at $y_H$ is the function $[0, 1] \to Y_H$ with value $[\gamma_t]_H$ at $t$. Its end point is $[\gamma]_H$. In particular, for $a = [\gamma] \in \pi_1(X, x_0)$ the point $y_H \cdot a$ is $[\gamma]_H$.
5. (Path-connectedness and the subgroup) $Y_H$ is path-connected and $(p_H)_*(\pi_1(Y_H, y_H)) = H$.
6. (Necessary and sufficient conditions) Let $X$ be path-connected and locally path-connected and $x_0 \in X$. For a subgroup $K$ of $\pi_1(X, x_0)$ say that there is a covering giving $K$ if there are a covering map $p : Y \to X$ with $Y$ path-connected and a point $y \in Y$ with $p(y) = x_0$ and $p_*(\pi_1(Y, y)) = K$. (i) If $X$ is semilocally simply connected, there is a covering giving $K$ for every subgroup $K$ of $\pi_1(X, x_0)$. (ii) If there is a covering giving the subgroup consisting of the identity alone, then $X$ is semilocally simply connected. Hence there is a covering giving $K$ for every subgroup $K$ exactly when $X$ is semilocally simply connected. (iii) For $K = \pi_1(X, x_0)$ there is a covering giving $K$ even if $X$ is not semilocally simply connected, namely the identity map $i_X$ with the point $x_0$.
:::

## 직관

피복 공간 $p : Y \to X$가 이미 있고 $Y$가 경로연결이라고 상상해 봅시다. $Y$의 점은 어떻게 부를 수 있을까요? 밑점 $y_0$에서 그 점까지 가는 연속 경로를 $X$로 내린 것으로 부르면 됩니다. $X$의 연속 경로 $\gamma$ 하나는 $y_0$에서 시작하는 들어올림의 끝점 하나를 가리킵니다. 두 연속 경로 $\gamma$, $\delta$가 같은 점을 가리키는 것은, $\gamma$로 갔다가 $\delta$를 거꾸로 돌아오면 $y_0$으로 돌아올 때, 곧 $[\gamma \ast \delta^-] \in p_*(\pi_1(Y, y_0))$일 때입니다. 이 정리는 이 말을 거꾸로 읽습니다. $Y$가 아직 없으니, 연속 경로를 이 조건으로 묶은 것을 $Y$의 점으로 삼습니다.

묶는 방향이 중요합니다. 두 연속 경로는 시작점 $x_0$을 함께 가지므로, 먼저 $\gamma$로 나갔다가 $\delta$로 돌아온 $\gamma \ast \delta^-$가 $x_0$에서의 닫힌 연속 경로입니다. 순서를 바꾼 $\gamma^- \ast \delta$는 $\gamma(1)$에서 닫히는 연속 경로여서 $\pi_1(X, x_0)$의 원소가 되지 않습니다. 끝점이 $x_0$인 경우에 이 조건은 $[\gamma][\delta]^{-1} \in H$이고, 그래서 섬유와 짝지어지는 것은 왼쪽이 아니라 오른쪽 잉여류 $H[\gamma]$입니다.

위상은 "끝을 조금 옮긴 경로는 가까운 점"이라는 생각으로 줍니다. $[\gamma]_H$의 둘레 $U[\gamma]$는 $\gamma$의 끝에 $U$ 안의 짧은 연속 경로를 이은 것들입니다. $\gamma$는 그대로 두고 끝만 움직이므로, 이 둘레는 $U$와 똑같이 생겨야 합니다. 그러려면 $U$ 안에서 옮겨 간 자리마다 점이 하나씩만 있어야 합니다. 자리마다 적어도 하나 있다는 것이 $U$의 경로연결이고, 하나뿐이라는 것이 $\mathcal{G}_X$의 조건입니다. 반국소 단일연결은 이 뒤의 것에 쓰입니다.

$H$가 작을수록 덜 묶으므로 $Y_H$는 커집니다. $H$가 전체이면 끝점이 같은 연속 경로를 모두 묶어 $Y_H$는 $X$와 같아지고, $H$가 항등원 하나이면 경로 호모토픽인 것만 묶습니다.

## 증명

:::idea
$x_0$에서 시작하는 연속 경로의 동치류로 $Y_H$를 만들고, $U[\gamma]$들이 겹치면 같다는 것을 먼저 보인다. 여기서 기저의 교집합 조건과 판이 서로소라는 것이 함께 나온다. $U$가 $\mathcal{G}_X$의 원소라는 것은 $p_H$가 $U[\gamma]$에서 $U$로 가는 전단사라는 데 쓰인다. 경로를 처음부터 $t$까지만 가는 $\gamma_t$의 동치류가 들어올림이 되고, 그 끝점이 $y_H$인지를 보면 부분군이 $H$임이 나온다. 연속 경로를 동치류마다 골라 두는 일은 없다.
:::

:::hint
$[\gamma']_H \in U[\gamma]$이면 $U[\gamma'] = U[\gamma]$임을 보이십시오. $\gamma' = \gamma \ast \delta$로 바꾸어 쓸 수 있습니다.
:::

:::hint
$U[\gamma]$의 두 점 $[\gamma \ast \delta]_H$, $[\gamma \ast \delta']_H$의 $p_H$의 값이 같다면 $\delta$와 $\delta'$은 어떤 관계에 있습니까?
:::

:::hint
$t$가 $t_0$에 가까우면 $\gamma_t$는 $\gamma_{t_0}$에 $\gamma$의 짧은 토막을 이은 것과 경로 호모토픽입니다. 그 호모토피는 $[0, 1]$ 안에서 먼저 만들고 $\gamma$와 합성하십시오.
:::

:::proof
아래에서 "군양 (3)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 번호이고, "반국소 (3)"은 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 번호이다. $\pi_1(X, x_0)$의 항등원은 $[c]$이다.

**경로류의 계산 두 가지.** $\gamma, \delta, \varepsilon \in \mathcal{A}$의 끝점이 모두 같으면 군양 (3), (4), (5)의 (ii)에 의해
$$
\begin{aligned}
[\gamma \ast \delta^-][\delta \ast \varepsilon^-] &= [\gamma]\bigl([\delta^-][\delta]\bigr)[\varepsilon^-] \\
&= [\gamma \ast \varepsilon^-]
\end{aligned}
$$
이다. 이것을 (가)라 한다. 또 $\alpha$, $\beta$가 $X$의 연속 경로이고 $\alpha(1) = \beta(0)$이면 $[(\alpha \ast \beta)^-] = [\beta^-][\alpha^-]$이다. 두 연속 경로 $(\alpha \ast \beta)^-$와 $\beta^- \ast \alpha^-$는 같은 함수이기 때문이다. $t \le \tfrac{1}{2}$에서는 둘 다 $\beta(1 - 2t)$이고 $t \ge \tfrac{1}{2}$에서는 둘 다 $\alpha(2 - 2t)$이다. 이것을 (나)라 한다.

**(1)의 증명.** $\gamma \in \mathcal{A}$이면 $[\gamma \ast \gamma^-] = [c] \in H$이므로 $\gamma\, R_H\, \gamma$이다. $\gamma\, R_H\, \delta$이면 (가)에서 $\varepsilon = \gamma$로 두어 $[\delta \ast \gamma^-] = [\gamma \ast \delta^-]^{-1} \in H$이므로 $\delta\, R_H\, \gamma$이다. $\gamma\, R_H\, \delta$이고 $\delta\, R_H\, \varepsilon$이면 세 끝점이 같고, (가)와 $H$가 곱에 닫혀 있다는 것에서 $\gamma\, R_H\, \varepsilon$이다. 따라서 $R_H$는 동치관계이다. 같은 동치류의 두 원소는 끝점이 같으므로 $p_H$는 함수이고, $p_H(y_H) = c(1) = x_0$이다.

(i) $\gamma$와 $\delta$가 경로 호모토픽이면 끝점이 같고 $[\gamma \ast \delta^-] = [\gamma][\delta^-] = [\delta][\delta^-] = [c] \in H$이다.

(ii) $\gamma(1) = \gamma'(1)$이므로 $\gamma \ast \delta$와 $\gamma' \ast \delta$가 정의되고 둘 다 $\mathcal{A}$의 원소이며 끝점이 $\delta(1)$로 같다. (나)와 군양 (3), (4), (5)에 의해
$$
\begin{aligned}
&[(\gamma \ast \delta) \ast (\gamma' \ast \delta)^-] \\
&\quad = [\gamma]\bigl([\delta][\delta^-]\bigr)[(\gamma')^-] \\
&\quad = [\gamma \ast (\gamma')^-] \in H
\end{aligned}
$$
이다.

(iii) $\gamma(1) = \delta(1) = x_0$이고 $[\gamma \ast \delta^-] = [\gamma][\delta]^{-1}$이므로, $[\gamma]_H = [\delta]_H$인 것은 정확히 $[\gamma][\delta]^{-1} \in H$일 때이다. [[left-coset|잉여류]]의 (7)에 의해 이것은 $H[\gamma] = H[\delta]$와 같은 말이다. $\delta = c$로 두면 $H[\gamma] = H[c] = H$, 곧 $[\gamma] \in H$가 된다.

**$U[\gamma]$의 성질.** $U \in \mathcal{G}_X$, $\gamma \in \mathcal{A}$이고 $\gamma(1) \in U$라 하자.

(다) $[\gamma]_H \in U[\gamma]$이고 $p_H(U[\gamma]) \subseteq U$이다. $\delta$를 $\gamma(1)$의 상수 연속 경로로 두면 $\gamma \ast \delta$는 $\gamma$와 경로 호모토픽이므로 (1)의 (i)에 의해 $[\gamma \ast \delta]_H = [\gamma]_H$이다. 또 $p_H([\gamma \ast \delta]_H) = \delta(1) \in U$이다.

(라) $\gamma' \in \mathcal{A}$이고 $[\gamma']_H \in U[\gamma]$이면 $\gamma'(1) \in U$이고 $U[\gamma'] = U[\gamma]$이다. $[\gamma']_H = [\gamma \ast \delta]_H$인 $U$ 안의 연속 경로 $\delta$가 있다. $\gamma'(1) = \delta(1) \in U$이고, (1)의 (ii)에 의해 $U[\gamma'] = U[\gamma \ast \delta]$이다. $\sigma$가 $\delta(1)$에서 시작하는 $U$ 안의 연속 경로이면 $\delta \ast \sigma$는 $U$ 안의 연속 경로이고 $(\gamma \ast \delta) \ast \sigma$는 $\gamma \ast (\delta \ast \sigma)$와 경로 호모토픽이므로 $[(\gamma \ast \delta) \ast \sigma]_H \in U[\gamma]$이다. 거꾸로 $\sigma$가 $\gamma(1)$에서 시작하는 $U$ 안의 연속 경로이면 $\delta^- \ast \sigma$는 $\delta(1)$에서 시작하는 $U$ 안의 연속 경로이고, 군양 (3), (4), (5)에 의해 $\gamma \ast \sigma$는 $(\gamma \ast \delta) \ast (\delta^- \ast \sigma)$와 경로 호모토픽이므로 $[\gamma \ast \sigma]_H \in U[\gamma \ast \delta]$이다.

(마) $W \in \mathcal{G}_X$이고 $W \subseteq U$이며 $\gamma(1) \in W$이면 $W[\gamma] \subseteq U[\gamma]$이다. $W$ 안의 연속 경로는 $U$ 안의 연속 경로이기 때문이다.

(바) $p_H$를 $U[\gamma]$로 제한하고 공역을 $U$로 둔 함수는 전단사이다. $x \in U$이면 $U$가 경로연결 부분집합이므로 $\gamma(1)$에서 $x$로 가는 $U$ 안의 연속 경로 $\delta$가 있고 $p_H([\gamma \ast \delta]_H) = x$이다. 곧 전사이다. $\delta$, $\delta'$이 $\gamma(1)$에서 시작하는 $U$ 안의 연속 경로이고 $\delta(1) = \delta'(1)$이면, $U \in \mathcal{G}_X$이므로 $\delta$와 $\delta'$은 $X$에서 경로 호모토픽이다. 따라서 $\gamma \ast \delta$와 $\gamma \ast \delta'$은 경로 호모토픽이고(군양 (1)) (1)의 (i)에 의해 $[\gamma \ast \delta]_H = [\gamma \ast \delta']_H$이다. 곧 단사이다.

**(2)의 증명.** 덮기 조건을 보인다. $y = [\gamma]_H \in Y_H$이면 반국소 (3)에 의해 $\gamma(1) \in U$인 $U \in \mathcal{G}_X$가 있고, (다)에 의해 $y \in U[\gamma]$이다.

교집합 조건을 보인다. $U[\gamma], V[\delta] \in \mathcal{B}_H$이고 $y \in U[\gamma] \cap V[\delta]$라 하자. $y = [\varepsilon]_H$인 $\varepsilon \in \mathcal{A}$를 하나 잡는다. (라)에 의해 $\varepsilon(1) \in U \cap V$이고 $U[\gamma] = U[\varepsilon]$, $V[\delta] = V[\varepsilon]$이다. $U \cap V$는 $\varepsilon(1)$의 근방이므로 반국소 (3)에 의해 $\varepsilon(1) \in W$이고 $W \subseteq U \cap V$인 $W \in \mathcal{G}_X$가 있다. (다)와 (마)에 의해 $y \in W[\varepsilon]$이고 $W[\varepsilon] \subseteq U[\varepsilon] \cap V[\varepsilon] = U[\gamma] \cap V[\delta]$이다.

**(3)의 증명.** *연속.* $O$가 $X$의 열린집합이고 $y = [\varepsilon]_H \in p_H^{-1}(O)$라 하자. $O$는 $\varepsilon(1)$의 근방이므로 $\varepsilon(1) \in U$이고 $U \subseteq O$인 $U \in \mathcal{G}_X$가 있다. (다)에 의해 $y \in U[\varepsilon]$이고 $U[\varepsilon] \subseteq p_H^{-1}(U) \subseteq p_H^{-1}(O)$이다. 따라서 $p_H^{-1}(O)$는 $Y_H$의 열린집합이다.

*열린 사상.* (바)에 의해 $p_H(U[\gamma]) = U$이고 이것은 $X$의 열린집합이다. $Y_H$의 열린집합은 그 안에 든 기저 원소들의 합집합이므로([[basis-for-a-topology|위상의 기저와 생성된 위상]]의 (3)) 그 상은 $X$의 열린집합들의 합집합이고, 열린집합이다.

*전사.* $x \in X$이면 $X$가 경로연결이므로 $x_0$에서 $x$로 가는 연속 경로 $\gamma \in \mathcal{A}$가 있고 $p_H([\gamma]_H) = x$이다.

*판의 족.* $U \in \mathcal{G}_X$라 하고 $\mathcal{V}_U = \{U[\gamma] : \gamma \in \mathcal{A},\ \gamma(1) \in U\}$로 둔다. 피복 사상의 정의의 조건 (a)–(d)를 확인한다. (a) $U[\gamma]$는 기저 원소이므로 열린집합이다. (b) $U[\gamma]$와 $U[\delta]$가 공통 원소 $[\varepsilon]_H$를 가지면 (라)에 의해 $U[\gamma] = U[\varepsilon] = U[\delta]$이다. (c) (다)에 의해 $U[\gamma] \subseteq p_H^{-1}(U)$이다. 거꾸로 $[\varepsilon]_H \in p_H^{-1}(U)$이면 $\varepsilon(1) \in U$이고 $[\varepsilon]_H \in U[\varepsilon] \in \mathcal{V}_U$이다. (d) $p_H$를 $U[\gamma]$로 제한하고 공역을 $U$로 둔 함수는 (바)에 의해 전단사이고, $p_H$가 연속이므로 연속이다. $U[\gamma]$는 $Y_H$에서 열려 있으므로 $U[\gamma]$의 열린집합은 $Y_H$의 열린집합이고, 그 상은 $X$의 열린집합이며 $U$에 포함되므로 $U$의 열린집합이다. 연속인 전단사이고 열린 사상이므로 [[homeomorphism|위상동형사상]]의 (1)에 의해 위상동형사상이다.

반국소 (3)에 의해 $X$의 모든 점은 $\mathcal{G}_X$의 어떤 원소에 들므로 $p_H$는 피복 사상이다.

**(4)의 증명.** $\gamma_t$는 $\gamma$의 $0$에서 $t$까지의 부분 연속 경로이므로([[continuous-path]]의 (8)) $\gamma_t \in \mathcal{A}$이고 $\gamma_t(1) = \gamma(t)$이다. $\hat\gamma(t) = [\gamma_t]_H$로 정한 함수 $\hat\gamma : [0, 1] \to Y_H$를 본다. $\gamma_0 = c$이고 $\gamma_1 = \gamma$이므로 $\hat\gamma(0) = y_H$, $\hat\gamma(1) = [\gamma]_H$이고, $p_H(\hat\gamma(t)) = \gamma(t)$이다. $\hat\gamma$가 연속임을 보이면 $\hat\gamma$는 $y_H$에서 시작하는 $\gamma$의 들어올림이고, [[path-lifting|경로 들어올림]]의 (1)에 의해 그런 것은 하나뿐이다.

$t_0 \in [0, 1]$이라 하고 $O$를 $\hat\gamma(t_0)$를 원소로 갖는 $Y_H$의 열린집합이라 하자. $\hat\gamma(t_0) \in B$이고 $B \subseteq O$인 $B \in \mathcal{B}_H$가 있다. $B = U[\delta]$이면 (라)에 의해 $\gamma(t_0) = \gamma_{t_0}(1) \in U$이고 $B = U[\gamma_{t_0}]$이다. $\gamma$가 연속이므로 실수 $r > 0$이 있어 $|t - t_0| < r$인 모든 $t \in [0, 1]$에서 $\gamma(t) \in U$이다. 이런 $t$를 하나 잡고, $\sigma_t$를 $\gamma$의 $t_0$에서 $t$까지의 부분 연속 경로, 곧 $s$에서의 값이 $\gamma((1 - s)t_0 + st)$인 연속 경로라 하자. $s \in [0, 1]$이면
$$
|(1 - s)t_0 + st - t_0| = s\,|t - t_0| < r
$$
이므로 $\sigma_t$는 $\gamma(t_0)$에서 시작하는 $U$ 안의 연속 경로이다.

$\gamma_t$가 $\gamma_{t_0} \ast \sigma_t$와 경로 호모토픽임을 보인다. $[0, 1]$의 세 연속 경로를
$$
\begin{aligned}
\lambda(s) &= st, \\
\mu(s) &= st_0, \\
\nu(s) &= (1 - s)t_0 + st
\end{aligned}
$$
로 정한다. $\lambda$와 $\mu \ast \nu$는 둘 다 $0$에서 $t$로 가는 $[0, 1]$의 연속 경로이므로 [[path-homotopy]]의 (2)의 (i)에 의해 $[0, 1]$에서 경로 호모토픽이다. 그 항목의 (3)에 의해 $\gamma \circ \lambda$와 $\gamma \circ (\mu \ast \nu)$는 $X$에서 경로 호모토픽이다. $\gamma \circ \lambda = \gamma_t$이고, [[continuous-path]]의 (4)에 의해 $\gamma \circ (\mu \ast \nu) = (\gamma \circ \mu) \ast (\gamma \circ \nu) = \gamma_{t_0} \ast \sigma_t$이다.

(1)의 (i)에 의해 $\hat\gamma(t) = [\gamma_{t_0} \ast \sigma_t]_H \in U[\gamma_{t_0}] = B \subseteq O$이다. 이것이 $|t - t_0| < r$인 모든 $t \in [0, 1]$에서 성립하므로 $\hat\gamma$는 $t_0$에서 연속이고, $t_0$은 아무 점이었다.

$a = [\gamma] \in \pi_1(X, x_0)$이면 $y_H \cdot a$는 $y_H$에서 시작하는 $\gamma$의 들어올림의 끝점이므로 $\hat\gamma(1) = [\gamma]_H$이다.

**(5)의 증명.** $Y_H$의 점은 $\gamma \in \mathcal{A}$에 대한 $[\gamma]_H$이고, (4)에 의해 $y_H$에서 $[\gamma]_H$로 가는 $Y_H$의 연속 경로 $\hat\gamma$가 있다. [[path-connected-space|경로연결 공간]]의 (2)에 의해 $Y_H$는 경로연결이다.

$\gamma$가 $x_0$에서의 닫힌 연속 경로라 하자. [[lifting-correspondence|들어올림 대응]]의 (6)에 의해 $[\gamma] \in (p_H)_*(\pi_1(Y_H, y_H))$인 것은 정확히 $y_H$에서 시작하는 $\gamma$의 들어올림의 끝점이 $y_H$일 때이다. (4)에 의해 그 끝점은 $[\gamma]_H$이고, (1)의 (iii)에 의해 $[\gamma]_H = y_H$인 것은 정확히 $[\gamma] \in H$일 때이다. 따라서 두 부분군은 같다.

**(6)의 증명.** (i)은 (3)과 (5)를 $H = K$에 쓴 것이다. $p_H(y_H) = x_0$이다.

(ii) $p : Y \to X$와 $y$가 항등원 하나로 이루어진 부분군을 주는 피복이라 하자. $p_*$는 단사이므로(들어올림 대응의 (5)) $\pi_1(Y, y)$의 원소는 하나뿐이고, $Y$는 경로연결이므로 [[simply-connected-space|단일연결 공간]]의 (1)에 의해 단일연결이다. 반국소 (5)의 (ii)에 의해 $X$는 반국소 단일연결이다. 둘째 문장은 이것과 (i)을 합친 것이다.

(iii) $i_X$는 위상동형사상이므로 피복 사상이고, $X$는 경로연결이며, $(i_X)_*$는 $\pi_1(X, x_0)$ 위의 항등함수이므로 그 상은 $\pi_1(X, x_0)$ 전체이다.
:::

## 예시와 반례

:::example[원 위의 $Y_H$]
원 $\mathbb{T}$와 밑점 $1$을 봅시다. $\mathbb{T}$는 경로연결입니다. $e : \mathbb{R} \to \mathbb{T}$가 피복 사상이고 $\mathbb{R}$이 국소 경로연결이며([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)) 단일연결이므로, [[maps-of-coverings|피복 공간 사이의 사상]]의 (2)와 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (5)의 (ii)에 의해 $\mathbb{T}$는 국소 경로연결이고 반국소 단일연결입니다. [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로 $\eta_k$와 자연수 $n$으로 $H = \{[\eta_{nk}] : k \in \mathbb{Z}\}$라 합시다. $1$에서의 닫힌 연속 경로 $\eta_j$, $\eta_k$가 $Y_H$의 같은 점을 주는 것은 $[\eta_j][\eta_k]^{-1} = [\eta_{j-k}] \in H$일 때, 곧 $n$이 $j - k$를 나눌 때입니다. 그러므로 $1$ 위의 섬유의 점은 $[\eta_0]_H, \dots, [\eta_{n-1}]_H$로 $n$개입니다.

[[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)의 $q_n(z) = z^n$도 $1$에서 같은 부분군 $H$를 줍니다. [[maps-of-coverings|피복 공간 사이의 사상]]의 (6)에 의해 $y_H$를 $1$로 보내는, $p_H$에서 $q_n$으로 가는 $\mathbb{T}$ 위의 위상동형사상이 있습니다. $H$가 항등원 하나이면 같은 까닭으로 $Y_H$는 실직선과 위상동형이고 $p_H$는 $e : \mathbb{R} \to \mathbb{T}$에 해당합니다. 이때 $[\gamma]_H$에 짝지어지는 실수는 $0$에서 시작하는 $\gamma$의 들어올림의 끝점입니다.
:::

:::example[$H$가 기본군 전체일 때]
$H = \pi_1(X, x_0)$이면 $\gamma\, R_H\, \delta$는 $\gamma(1) = \delta(1)$이라는 조건만 남습니다. 그래서 $p_H$는 단사이고, [[number-of-sheets|피복 사상의 장수]]의 (3)의 (ii)에 의해 위상동형사상입니다. (6)의 (iii)의 항등함수와 같은 피복입니다. 이 경우에는 결과만 보면 $X$가 반국소 단일연결일 필요가 없지만, $Y_H$에 위상을 주는 (2)의 방법은 $\mathcal{G}_X$를 쓰므로 그 가정이 있을 때만 씁니다.
:::

:::counterexample[경로연결이 아닌 열린집합으로 만든 $U[\gamma]$]
$X = \mathbb{R}$, $x_0 = 0$이고 $H$가 항등원 하나라 합시다. $U$가 경로연결이 아닌 열린집합 $(-1, 1) \cup (2, 3)$이고 $\gamma = c$이면, 같은 식으로 정한 $U[c]$의 점은 끝점이 $(-1, 1)$에 드는 동치류뿐입니다. $0$에서 시작하는 $U$ 안의 연속 경로는 $(2, 3)$으로 건너가지 못하기 때문입니다. 그래서 $p_H$는 $U[c]$를 $U$ 전체로 옮기지 못합니다. $\mathcal{G}_X$의 원소가 경로연결이어야 하는 까닭입니다.
:::

:::counterexample[$\mathcal{G}_X$에 들지 않는 $U$]
$X = \mathbb{T}$, $x_0 = 1$이고 $H$가 항등원 하나라 합시다. $U = \mathbb{T}$는 경로연결 열린집합이지만 $\mathcal{G}_{\mathbb{T}}$에 들지 않습니다. 같은 식으로 $U[c]$를 만들면 $1$에서 시작하는 모든 연속 경로의 동치류가 들어가 $U[c] = Y_H$이고, $p_H$는 그 위에서 단사가 아닙니다. 서로 다른 두 점 $[c]_H$와 $[\eta_1]_H$가 모두 $1$로 가기 때문입니다.
:::

## 확인 질문

:::check[$X$가 단일연결이면 $Y_H$는 무엇인가? $X$는 국소 경로연결이라 하고 공집합이 아니라 한다.]
$\pi_1(X, x_0)$의 부분군은 항등원 하나로 이루어진 것뿐이고, 그것은 기본군 전체이기도 합니다. 그러므로 $p_H : Y_H \to X$는 단사인 피복 사상이고, [[number-of-sheets|피복 사상의 장수]]의 (3)의 (ii)에 의해 위상동형사상입니다. $x_0$에서 $x$로 가는 연속 경로는 모두 서로 경로 호모토픽이어서, $Y_H$의 점은 $X$의 점마다 하나씩입니다.
:::

:::check[$X$가 하우스도르프 공간이면 $Y_H$도 하우스도르프 공간인가?]
그렇습니다. [[hausdorff-space|하우스도르프 공간]]의 조건을 확인합니다. $y \ne y'$이라 합시다. $p_H(y) \ne p_H(y')$이면 $X$에서 두 점을 나누는 서로소인 근방의 역상이 $y$와 $y'$을 나눕니다. $p_H(y) = p_H(y')$이면 이 점이 드는 $U \in \mathcal{G}_X$를 잡습니다. $y$와 $y'$은 $U$ 위의 판에 하나씩 드는데, 한 판에서 $p_H$는 단사이므로 두 판은 서로 다릅니다. 서로 다른 판은 서로소인 열린집합입니다. 이 논법은 $p_H$가 피복 사상이라는 것만 썼습니다.
:::

:::check[(3)의 증명에서 $X$가 경로연결이라는 가정과 국소 경로연결이라는 가정은 각각 어디에 쓰였는가?]
$X$가 경로연결이라는 것은 $p_H$가 전사라는 데 쓰였습니다. $X$가 국소 경로연결이라는 것은 반국소 단일연결과 함께 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (3)을 통해, 모든 점의 모든 근방 안에 $\mathcal{G}_X$의 원소가 있다는 꼴로 쓰였습니다. 기저의 두 조건, $p_H$의 연속, 고르게 덮인 열린집합이 충분히 있다는 것이 모두 여기에 기댑니다.
:::
