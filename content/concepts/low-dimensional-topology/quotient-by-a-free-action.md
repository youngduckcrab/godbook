---
title: 작용으로 나눈 몫다양체
title_en: "Quotient Manifolds by Free Actions"
aliases: ["몫다양체", "판을 가르는 작용의 몫다양체", "렌즈공간", "클라인 병", "뫼비우스 띠", "quotient manifold", "properly discontinuous action", "lens space"]
kind: theorem
field: low-dimensional-topology
msc: ["57R05", "57S17"]
level: grad
summary: "군이 다양체에 미분동형으로 작용하면서 판을 가르고 서로 다른 궤도를 열린집합으로 가를 수 있으면, 궤도공간에 몫사상이 국소 미분동형인 매끄러운 구조가 하나뿐임을 증명한다. 유한군의 자유로운 작용, 원환면, 실사영공간, 렌즈공간에 쓴다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, real-projective-space-and-grassmannian, covering-from-a-group-action, covering-map, orbit-space-examples, group-action, orbit-of-an-action, hausdorff-space, operations-on-countable-sets, homeomorphism, continuous-image-of-compact, heine-borel-in-rn, unit-sphere-in-rn, compact-space, universal-property-of-quotient-maps, quotient-topology]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Quotient manifolds, 1-manifolds.tex:446–480; Differentiable manifolds, 1-manifolds.tex:386–405"
    checked: original
    note: "출처는 몫공간이 하우스도르프일 조건을 동치관계의 그래프가 닫혀 있다는 것으로 적고(465–475행) 증명을 생략하며, 군의 작용으로 나눈 다양체의 일반론은 강의에서 다루지 않는다고 적는다(477–480행). 이 항목은 이산적으로 움직이는 작용만 다루고, 좌표 공으로 차트를 만든다. ℝ 을 ℤ 로 나눈 원은 386–405행의 예이다. 예시 '클라인 병과 뫼비우스 띠'의 뫼비우스 띠는 10-integration.tex:254–258 의 연습문제에서 ℝ × (−1, 1)의 몫으로 나온다."
  - ref: benedetti-differential-topology
    loc: "p. 127"
    checked: original
    note: "출처는 자유롭고 콤팩트 집합마다 되돌아오는 원소가 유한 개인 작용을 가정하고, 몫이 하우스도르프이고 가산 기저를 갖는다는 것을 알려진 사실로 인용한 뒤 몫사상의 국소 역에 차트를 합성해 아틀라스를 얻는다. (1)의 차트도 그렇게 만들며, 하우스도르프라는 것은 (나)에서, 가산 개의 차트는 좌표 공에서 얻는다. 같은 쪽의 (2)는 실사영공간을 구면을 대척점 사상이 생성하는 군으로 나눈 몫으로 얻는다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Exercise 3.15, p. 48; Theorem 3.20 과 Remark 3.21, p. 49–50"
    checked: original
    note: "출처의 properly discontinuous 는 (가)이다. 정리 3.20 은 리 군의 고유하고 자유로운 작용의 몫을 다루며, Remark 3.21 의 (ii)가 (2)와 같은 성질이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
다양체와 좌표 공은 [[abstract-smooth-manifold|매끄러운 다양체]]의 것이고, 매끄러운 사상과 국소 미분동형은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것이다. $M$은 $m$차원 다양체이고 군 $\Gamma$가 $M$에 [[group-action|작용]]한다고 하자. $\gamma \in \Gamma$와 $O \subseteq M$에 대하여 $\gamma \cdot O = \{\gamma \cdot p : p \in O\}$로 쓰고, $e$는 $\Gamma$의 항등원이다. 모든 $\gamma \in \Gamma$에서 $p$를 $\gamma \cdot p$로 보내는 $\theta(\gamma) : M \to M$이 매끄러울 때 $\Gamma$가 $M$에 **미분동형으로 작용한다**고 한다. $\theta(\gamma^{-1})$이 역함수이므로 이때 $\theta(\gamma)$는 미분동형이다. 다음 두 조건을 생각한다.

- (가) 작용이 [[covering-from-a-group-action|판을 가르는 작용]]이다. 곧 모든 $p \in M$에 대하여 $p \in O$이고 $e$가 아닌 모든 $\gamma$에서 $\gamma \cdot O \cap O = \emptyset$인 열린집합 $O$가 있다.
- (나) 궤도가 서로 다른 모든 $p, p' \in M$에 대하여 $p \in O$, $p' \in O'$이고 모든 $\gamma$에서 $\gamma \cdot O \cap O' = \emptyset$인 열린집합 $O$, $O'$이 있다.

궤도공간 $\Gamma \backslash M$에는 몫위상을 주고, $q : M \to \Gamma \backslash M$을 표준 몫사상이라 하자.

$\Gamma$가 $M$에 미분동형으로 작용한다고 하면 다음이 성립한다.

1. (몫다양체) (가)와 (나)가 성립하면 $\Gamma \backslash M$에는 $q$가 국소 미분동형인 $m$차원 매끄러운 구조가 꼭 하나 있다. 이 다양체를 $M$의 $\Gamma$에 의한 **몫다양체**라 한다. $q$는 [[covering-map|피복 사상]]이다.
2. (몫에서 나가는 사상) (가)와 (나)가 성립하고 $N$이 다양체라 하자. $F : \Gamma \backslash M \to N$이 매끄러운 것은 정확히 $F \circ q$가 매끄러울 때이다. 매끄러운 $G : M \to N$이 모든 $\gamma$와 $p$에서 $G(\gamma \cdot p) = G(p)$를 만족하면 $F \circ q = G$인 매끄러운 $F$가 꼭 하나 있다.
3. (조건 (나)의 뜻) (나)가 성립하는 것은 정확히 $\Gamma \backslash M$이 하우스도르프 공간일 때이다.
4. (유한군) $\Gamma$가 유한군이고, $e$가 아닌 모든 $\gamma$와 모든 $p$에서 $\gamma \cdot p \ne p$이면 (가)와 (나)가 성립한다.
5. (유클리드 공간을 나눈 것) $m \ge 1$이고 $\Gamma$가 $\mathbb{R}^m$에 등거리사상으로 작용하며, 어떤 $\delta > 0$이 있어 $e$가 아닌 모든 $\gamma$와 모든 $p$에서 $\lVert \gamma \cdot p - p \rVert \ge \delta$라 하자. 그러면 (가)와 (나)가 성립한다. 특히 $\mathbb{Z}^m$이 평행이동으로 작용하면 콤팩트한 $m$차원 다양체 $\mathbb{Z}^m \backslash \mathbb{R}^m$을 얻는다.
6. (실사영공간) $n \ge 1$이고 $\{1, -1\}$이 $\mathbb{S}^n$에 곱셈으로 작용할 때의 몫다양체의 구조는 [[real-projective-space-and-grassmannian|실사영공간과 그라스만 다양체]]의 (4)의 $\mathbb{R}\mathrm{P}^n$의 구조와 같다.
:::

:::english
Let a group $\Gamma$ act on an $m$-manifold $M$ by diffeomorphisms, meaning that every $p \to \gamma \cdot p$ is smooth. Consider: (a) every $p$ has an open neighbourhood $O$ with $\gamma \cdot O \cap O = \emptyset$ for all $\gamma \ne e$; (b) points $p, p'$ in different orbits have open neighbourhoods $O$, $O'$ with $\gamma \cdot O \cap O' = \emptyset$ for all $\gamma$. Let $q : M \to \Gamma \backslash M$ be the quotient map onto the orbit space.

1. (Quotient manifold) Under (a) and (b), $\Gamma \backslash M$ has exactly one smooth structure of dimension $m$ for which $q$ is a local diffeomorphism. With it $\Gamma \backslash M$ is the **quotient manifold**, and $q$ is a covering map.
2. (Maps out of the quotient) Under (a) and (b), $F : \Gamma \backslash M \to N$ is smooth exactly when $F \circ q$ is smooth, and a smooth $\Gamma$-invariant $G : M \to N$ factors uniquely as $F \circ q$ with $F$ smooth.
3. (Meaning of (b)) Condition (b) holds exactly when $\Gamma \backslash M$ is Hausdorff.
4. (Finite groups) If $\Gamma$ is finite and $\gamma \cdot p \ne p$ for all $\gamma \ne e$ and all $p$, then (a) and (b) hold.
5. (Quotients of Euclidean space) If $m \ge 1$, $\Gamma$ acts on $\mathbb{R}^m$ by isometries, and for some $\delta > 0$ we have $\lVert \gamma \cdot p - p \rVert \ge \delta$ for all $\gamma \ne e$ and all $p$, then (a) and (b) hold. In particular the translations by $\mathbb{Z}^m$ give a compact $m$-manifold $\mathbb{Z}^m \backslash \mathbb{R}^m$.
6. (Real projective space) For $n \ge 1$ the quotient structure of $\mathbb{S}^n$ by $\{1, -1\}$ is the structure of $\mathbb{R}\mathrm{P}^n$ obtained from $\operatorname{Gr}(1, n+1)$.
:::

## 직관

[[covering-from-a-group-action|군의 작용으로 얻는 피복]]에서는 궤도공간의 위상만 보았습니다. 여기서는 그 위에 미분을 할 수 있는 구조를 줍니다. (가)가 말하는 작은 열린집합 $O$에서는 $q$가 단사이므로, $O$의 좌표를 그대로 궤도공간의 좌표로 쓸 수 있습니다. 같은 궤도의 다른 점 둘레에서 가져온 좌표와 견주면 그 차이는 $\theta(\gamma)$ 하나이고, 이것이 매끄러우므로 두 좌표는 맞습니다.

(가)만으로는 좌표는 생기지만 하우스도르프라는 보장이 없습니다. (나)가 그것을 채웁니다. 조건 (가)와 (나)는 어느 쪽도 군 $\Gamma$가 가산이라고 말하지 않습니다. 가산 개의 차트는 $M$의 좌표 공에서 옵니다.

## 증명

:::idea
$M$의 가산인 좌표 공 가운데 $\gamma \cdot B \cap B = \emptyset$인 것만 모은다. 그 위에서 $q$의 역함수를 취하고 좌표를 읽으면 차트가 된다.
:::

:::hint
$q|_B$와 $q|_{B'}$의 역함수를 견주어라. $q(p) = q(p')$이고 $p \in B$, $p' \in B'$이면 $p' = \gamma \cdot p$인 $\gamma$가 있고, $p$ 둘레에서 한쪽 역함수는 다른 쪽에 $\theta(\gamma)$를 합성한 것이다.
:::

:::proof
작용하는 사상 $\theta(\gamma)$는 연속이므로 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]을 쓸 수 있다. 그 (1)에 의해 $q$는 열린 사상이다.

**(3).** $p$, $p'$의 궤도가 다르다고 하자. $O \ni p$, $O' \ni p'$이 열린집합이면 $q(O)$와 $q(O')$은 $q(p)$와 $q(p')$의 열린 근방이고, 둘이 만나는 것은 정확히 $\gamma \cdot O \cap O' \ne \emptyset$인 $\gamma$가 있을 때이다. 따라서 (나)이면 $\Gamma \backslash M$은 하우스도르프이다. 거꾸로 $q(p)$와 $q(p')$의 서로소인 열린 근방 $V$, $V'$이 있으면 $O = q^{-1}(V)$, $O' = q^{-1}(V')$이 (나)의 열린집합이다.

**(1).** $M$의 가산 아틀라스를 하나 잡고 [[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 가산인 좌표 공의 기저를 생각한다. 그 가운데 $e$가 아닌 모든 $\gamma$에서 $\gamma \cdot B \cap B = \emptyset$인 것 전체를 $\mathcal{B}$라 하자. $\mathcal{B}$는 가산이고([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)), (가)의 $O$ 안에서 기저의 원소를 잡을 수 있으므로 $M$을 덮는다. $B \in \mathcal{B}$이면 같은 인용의 (2)의 (i)에 의해 $q(B)$는 열린집합이고 $q|_B : B \to q(B)$는 위상동형사상이다. $B$가 차트 $(U, x)$의 좌표 공일 때
$$
y_B = x \circ (q|_B)^{-1} : q(B) \to x(B)
$$
로 두면 $(q(B), y_B)$는 (3)에 의해 하우스도르프 공간인 $\Gamma \backslash M$의 차트이다.

$B, B' \in \mathcal{B}$의 차트를 $x$, $x'$이라 하자. $a \in y_B(q(B) \cap q(B'))$이고 $p = x^{-1}(a) \in B$이면 $q(p) = q(p')$인 $p' \in B'$이 있고, $p' = \gamma \cdot p$인 $\gamma$가 있다. $O = B \cap \theta(\gamma)^{-1}(B')$은 $p$를 품는 열린집합이고, $r \in O$이면 $q(r) = q(\gamma \cdot r)$, $\gamma \cdot r \in B'$이므로 $(q|_{B'})^{-1}(q(r)) = \gamma \cdot r$이다. 그래서 $x(O)$ 위에서
$$
y_{B'} \circ y_B^{-1} = x' \circ \theta(\gamma) \circ x^{-1}
$$
이고 이것은 매끄럽다. $B$와 $B'$을 바꾸어도 같으므로 두 차트는 맞는다. $\{(q(B), y_B) : B \in \mathcal{B}\}$는 가산 아틀라스이고, 매끄러운 다양체의 (1)에 의해 매끄러운 구조 하나를 정한다. $B \in \mathcal{B}$ 위에서 $q|_B = y_B^{-1} \circ x$는 차트와 차트의 역의 합성이므로 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (ii)에 의해 미분동형 $B \to q(B)$이다. 따라서 $q$는 국소 미분동형이다.

다른 구조 $\mathcal{S}'$에서도 $q$가 국소 미분동형이라 하자. $B \in \mathcal{B}$이면 $q|_B : B \to q(B)$는 전단사인 국소 미분동형이므로 미분동형이고, $y_B : q(B) \to x(B)$는 $\mathcal{S}'$에 대해서도 미분동형이다. 같은 인용의 (4)의 (ii)에 의해 $y_B$는 $\mathcal{S}'$의 차트이므로, $\mathcal{S}'$은 위의 가산 아틀라스를 포함하는 극대 아틀라스이고 처음 구조와 같다. $q$가 피복 사상이라는 것은 군의 작용으로 얻는 피복의 (2)이다.

**(2).** $F$가 매끄러우면 $F \circ q$는 매끄럽다. 거꾸로 $F \circ q$가 매끄러우면, 열린집합 $q(B)$ 위에서 $F = (F \circ q) \circ (q|_B)^{-1}$이므로 $F$는 매끄럽다. $q(B)$들이 $\Gamma \backslash M$을 덮으므로 다양체 사이의 매끄러운 사상의 (2)의 (iii)에 의해 $F$는 매끄럽다. 둘째 문장의 $F$는 $F(\Gamma \cdot p) = G(p)$로 하나로 정해진다.

**(4).** $M$은 하우스도르프 공간이므로 군의 작용으로 얻는 피복의 (5)에 의해 작용은 판을 가르고 궤도공간은 하우스도르프이다. (3)을 쓴다.

**(5).** $O = B(p, \delta/2)$로 두자. $r, \gamma \cdot r \in O$이면 $\lVert \gamma \cdot r - r \rVert < \delta$이므로 $\gamma = e$이다. 곧 (가)가 성립한다. $p$, $p'$의 궤도가 다르다고 하자. $\gamma \cdot p$와 $\gamma' \cdot p$, $\gamma \ne \gamma'$의 거리는 $\lVert (\gamma'\gamma^{-1}) \cdot (\gamma \cdot p) - \gamma \cdot p \rVert \ge \delta$이므로, $B(p', \delta/2)$에는 $p$의 궤도의 점이 많아야 하나 든다. 그래서 $0 < \rho \le \delta/2$이고 모든 $\gamma$에서 $\lVert \gamma \cdot p - p' \rVert \ge \rho$인 $\rho$가 있다($p'$은 $p$의 궤도에 들지 않는다). $O = B(p, \rho/2)$, $O' = B(p', \rho/2)$로 두면, 등거리사상이므로 $\gamma \cdot O = B(\gamma \cdot p, \rho/2)$이고 이것은 $O'$과 만나지 않는다. $\mathbb{Z}^m$의 평행이동은 $\delta = 1$로 가정을 만족한다. 모든 궤도는 상자 $\{x : 0 \le x_i \le 1\}$의 점을 품으므로 몫다양체는 [[heine-borel-in-rn|콤팩트 집합]]의 연속 상이고, 콤팩트하다.

**(6).** $q : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$을 몫사상이라 하자. 실사영공간과 그라스만 다양체의 (4)에 의해 $q$는 그 구조에 대하여 $z$를 $[z]$로 보내는 매끄러운 사상이다. $\varepsilon \in \{1, -1\}$이고 $i \in \{1, \dots, n+1\}$일 때 열린집합 $\{z \in \mathbb{S}^n : \varepsilon z_i > 0\}$을 $q$는 $U_i$ 위로 단사로 보내고, 그 역함수는 비율의 차트로 읽으면 $w \in \mathbb{R}^n$을, $w$의 $i$번째 자리에 $1$을 끼운 벡터 $\hat w$에 대한
$$
\varepsilon\,\lVert \hat w \rVert^{-1}\,\hat w
$$
로 보낸다. 이것은 매끄러우므로 $q$는 국소 미분동형이고, (1)의 유일성에 의해 두 구조는 같다.
:::

## 예시와 반례

:::example[클라인 병과 뫼비우스 띠]
$\mathbb{R}^2$에서 $\alpha(s, t) = (s + 1, -t)$, $\beta(s, t) = (s, t + 1)$이 생성하는 군 $\Gamma$를 생각합니다. [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)에 의해 $\Gamma$의 원소는 $(s, t)$를 $(s + k, (-1)^k(t + l))$로 보내고, $k$, $l$은 정수입니다. $k \ne 0$이면 첫째 좌표가 $1$ 이상 움직이고, $k = 0$, $l \ne 0$이면 둘째 좌표가 $1$ 이상 움직이므로 $\delta = 1$로 (5)를 쓸 수 있습니다. 몫다양체는 콤팩트한 $2$차원 다양체이고 클라인 병이라 부릅니다. $\alpha$ 하나가 생성하는 군으로 나누면 콤팩트하지 않은 $2$차원 다양체가 되고, 이것이 열린 뫼비우스 띠입니다.
:::

:::example[렌즈공간]
$a \ge 2$가 정수이고 $b$가 $a$와 서로소인 정수라 합시다. $\mathbb{S}^3$을 $|z|^2 + |w|^2 = 1$인 $(z, w) \in \mathbb{C} \times \mathbb{C}$ 전체로 보고 $\zeta = e^{2\pi i/a}$라 하면, 원소가 $a$개인 순환군이
$$
k \cdot (z, w) = (\zeta^kz,\ \zeta^{kb}w)
$$
로 작용합니다. $z \ne 0$이면 $\zeta^k = 1$일 때만, $w \ne 0$이면 $\zeta^{kb} = 1$일 때만 고정되고, $b$가 $a$와 서로소이므로 둘 다 $k$가 $a$의 배수일 때입니다. (4)에 의해 콤팩트한 $3$차원 몫다양체 $L(a; b)$를 얻고 이것을 렌즈공간이라 합니다. $a = 2$이면 $\mathbb{R}\mathrm{P}^3$입니다.
:::

:::counterexample[조건 (나)가 없는 작용]
$\mathbb{Z}$가 $M = \mathbb{R}^2 - \{(0, 0)\}$에 $n \cdot (s, t) = (2^ns, 2^{-n}t)$로 작용합니다. $s \ne 0$이면 $(s, t)$의 근방으로 첫째 좌표가 $\frac{3}{4}s$와 $\frac{5}{4}s$ 사이인 점 전체를 잡습니다. $2$배 하면 겹치지 않으므로 (가)가 성립하고, $t \ne 0$일 때도 같습니다. 그러나 $(1, 0)$과 $(0, 1)$의 궤도는 다른데도 가를 수 없습니다. $n$이 크면 $(2^{-n}, 1)$은 $(0, 1)$에 가깝고, $n \cdot (2^{-n}, 1) = (1, 2^{-n})$은 $(1, 0)$에 가깝습니다. 궤도공간은 하우스도르프가 아니므로 다양체가 아닙니다. (4)의 유한군과 (5)의 등거리사상에서는 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[$\{1, -1\}$이 $\mathbb{R}$에 곱셈으로 작용할 때 (1)을 쓸 수 있는가?]
없습니다. $0$이 $-1$로 고정되므로 $0$의 어떤 근방 $O$도 $(-1) \cdot O \cap O = \emptyset$일 수 없고 (가)가 깨집니다. 궤도공간은 $[0, \infty)$와 위상동형이어서 $0$에 해당하는 점의 둘레가 실직선처럼 생기지 않았습니다. $\mathbb{R} - \{0\}$으로 줄이면 (4)를 쓸 수 있고 몫다양체는 $(0, \infty)$와 미분동형입니다.
:::

:::check[$\mathbb{Z}$가 $\mathbb{R}$에 평행이동으로 작용할 때, 매끄러운 함수 $\mathbb{Z} \backslash \mathbb{R} \to \mathbb{R}$는 $\mathbb{R}$ 위의 어떤 함수와 같은가?]
(2)에 의해 모든 $t$에서 $g(t + 1) = g(t)$인 매끄러운 함수 $g : \mathbb{R} \to \mathbb{R}$, 곧 주기가 $1$인 매끄러운 함수와 같습니다.
:::
