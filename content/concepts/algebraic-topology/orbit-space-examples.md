---
title: 작용으로 얻는 피복의 예
title_en: Examples of Orbit Spaces
aliases: [궤도공간의 예, 실사영공간, n차원 실사영공간, 실사영공간의 기본군, 원환면과 평면의 평행이동, real projective space, torus as an orbit space, covering of the torus by the plane]
kind: proposition
field: algebraic-topology
msc: ["57M10", "54B15"]
level: undergrad
summary: 평면을 두 방향의 정수만큼 옮기는 작용의 궤도공간은 원환면이다. 한 방향의 옮기기에 뒤집기를 섞으면 기본군이 아벨군이 아닌 콤팩트 하우스도르프 공간을 얻고, 이것은 원환면과 위상동형이 아니다. 구면의 대척점을 붙인 궤도공간을 실사영공간이라 하며, 차원이 2 이상이면 그 기본군은 원소가 둘인 군이다.
requires: [covering-from-a-group-action, deck-transformation, covering-map, number-of-sheets, fundamental-group, simply-connected-space, locally-path-connected-space, circle-from-interval, torus, unit-sphere-in-rn, max-metric-and-product-topology, symmetric-group, subgroup-generated-by-a-subset, power-in-a-group, even-and-odd, subgroup-examples, su2-covers-so3, antipodal-quotient-of-the-circle, maps-of-coverings, continuity-in-metric-spaces, exponential-covering-of-circle, open-or-closed-surjection-is-a-quotient-map, fundamental-group-of-a-product, path-connected-space, open-connected-sets-are-path-connected, group-homomorphism, laws-of-exponents, subgroup-criteria, group-action-examples, archimedean-property, closed-interval-is-compact, product-of-compact-spaces, continuous-image-of-compact, continuous-image-of-path-connected, fundamental-group-of-torus, induced-homomorphism, group-isomorphism, norm-in-inner-product-space, metric-space-is-hausdorff, sphere-is-simply-connected, subspace-topology, convex-set, neighborhood, plane-and-complex-plane, fundamental-group-of-circle, unit-quaternions]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "2절 Example 2.3, p. 5; Example 2.4, p. 6; Corollary 3.3, p. 9; 7절 Example 7.11, p. 21; 8절 Lemma 8.3 의 증명, p. 28"
    checked: original
    note: "출처 Example 2.3 은 (±1, x) 를 ±x 로 보내는 ℤ/2 의 Sⁿ 위의 작용을 covering space action 의 예로 들고 그 궤도공간을 real projective space RPⁿ 이라 적는다. Example 2.4 는 n ≥ 1 에서 Sⁿ → RPⁿ 이 피복 사상이라고 적는다. (3)의 정의와 (i)이다. Corollary 3.3 은 n > 1 이면 π₁(RPⁿ) = C₂ 라고 하고, 구면이 단일연결이라는 것에서 섬유와 기본군의 전단사를 얻어 증명한다. (3)의 (iii)은 같은 결과를 '군의 작용으로 얻는 피복' 의 (4)로 얻은 것이다. 예시 '$\\mathbb{R}\\mathrm{P}^2$에서 두 번 돌면 줄어드는 길'은 그 증명이 사영공간에서 N 과 −N 을 잇는 구면의 경로를 내리는 것과 같은 발상이다. 출처는 그 경로를 (cos(2πjs), sin(2πjs), 0, …, 0) 으로 적고 N 에서 (−1)^jN 으로 간다고 하는데, 그 식의 끝점은 N 이다. 예시의 경로는 각이 πs 이다. Example 7.11 은 n·(x, t) = (x + n, (−1)ⁿt) 인 ℤ 의 ℝ × [−1, 1] 위의 작용으로 뫼비우스 띠를 얻고 장수가 짝수인 피복 공간은 cylinder 라고 적는다. (2)의 α 가 ℝ × ℝ 위의 같은 꼴이고, 확인 질문 '$m$이 짝수인 $\\alpha^m\\beta^n$ 전체가 이루는 부분군의 궤도공간은 무엇인가?'는 짝수 번 뒤집으면 뒤집힘이 없어진다는 같은 발상이다. Lemma 8.3 의 증명은 Sp(1) → SO(3) 이 S³ → RP³ 과 같은 피복이라고 적는다. (3)의 (v)와 견줄 수 있다."
  - ref: chen-napkin
    loc: "Covering projections 장, Regular coverings 절의 예 The torus, ℝP², Fundamental group of ℝP², topology/cover-project.tex:507–562"
    checked: original
    note: "출처의 예 The torus 는 (m, n)·(x, y) = (m + x, n + y) 로 정한 ℤ × ℤ 의 ℝ² 위의 작용에서 [0, 1)² 을 대표로 잡아 원환면 S¹ × S¹ 과 피복 사상 ℝ² → S¹ × S¹ 을 얻는다. (1)과 같은 작용이고, (1)은 대표를 잡지 않고 (e(s), e(t)) 로 가는 함수가 열린 사상이라는 것으로 보인다. 예 ℝP² 와 그 기본군의 예는 (3)의 n = 2 인 경우이다. 출처는 섬유의 크기가 2 이고 원소가 둘인 군이 하나뿐이라는 것으로 기본군을 정한다."
  - ref: chen-napkin
    loc: "Some topological constructions 장, The torus, Klein bottle, ℝPⁿ, ℂPⁿ 절, topology/constructions.tex:450–494, 496–665"
    checked: original
    note: "출처는 Real projective space 소절에서 ℝPⁿ 을 정의하고 그 안의 예에서 ℝP¹ 이 원임을 설명한다. (3)의 (iv)이다. The Klein bottle 소절은 정사각형의 변을 한 쌍은 같은 방향으로, 한 쌍은 뒤집어 붙인 공간을 Klein bottle 이라 부른다. (2)에서 [0, 1] × [0, 1] 의 변을 그렇게 짝짓는 것은 아래 변을 위 변으로 옮기는 β 와, 왼쪽 변의 (0, t) 를 오른쪽 변의 (1, 1 − t) 로 옮기는 βα 이다. 이 항목은 (2)의 궤도공간을 군과 몫공간으로만 다루고, 다른 방법으로 만든 공간과 위상동형이라고 주장하지 않는다."
  - ref: fuglede-basic-topology
    loc: "연습문제 4.10, content/exercises.tex:152"
    checked: original
    note: "출처 연습문제 4.10 은 Sⁿ 위에 x = ±y 이면 x ∼ y 로 정한 관계의 몫공간을 실사영공간 ℝPⁿ 이라 부르고, n ≥ 2 에서 그 기본군이 원소가 둘인 군임을 보이라고 한다. (3)의 정의와 (iii)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
위상동형사상으로 작용한다는 것, 판을 가르는 작용, 궤도공간 $G \backslash Y$와 그 표준 몫사상은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 것이고, 덮개 변환과 $\operatorname{Deck}(p)$는 [[deck-transformation|덮개 변환]]의 것이다. 피복 사상은 [[covering-map|피복 사상]], 장수는 [[number-of-sheets|피복 사상의 장수]], 기본군은 [[fundamental-group]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이고, 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 원 $\mathbb{T}$와 함수 $e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]], 원환면 $\mathbb{T} \times \mathbb{T}$는 [[torus|원환면]], 단위구면 $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $\mathbb{R} \times \mathbb{R}$에는 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (2)의 보통 위상을 주고, $d_{\max}$는 최대 거리이다. 대칭군 $S_{\mathbb{R} \times \mathbb{R}}$은 [[symmetric-group|대칭군]], 부분집합이 생성하는 부분군 $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이고, 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이다. 정수 $m$에 대하여 $(-1)^m$은 $m$이 [[even-and-odd|짝수]]이면 $1$, 홀수이면 $-1$이다. $\{1, -1\}$은 곱셈으로 군이다([[subgroup-examples|부분군의 예와 교집합]]의 (3)).

다음이 성립한다.

1. (원환면) 직곱 $\mathbb{Z} \times \mathbb{Z}$가 $\mathbb{R} \times \mathbb{R}$에 $(m, n) \cdot (s, t) = (s + m, t + n)$으로 작용하게 하자.
   - (i) 이것은 판을 가르는 작용이다. $(s, t)$에서의 값이 $(e(s), e(t))$인 함수 $E_2 : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$는 피복 사상이고, $(s, t)$의 궤도를 $E_2(s, t)$로 보내는 함수는 궤도공간에서 $\mathbb{T} \times \mathbb{T}$로의 위상동형사상이다.
   - (ii) $E_2$의 덮개 변환은 정확히 $(m, n) \in \mathbb{Z} \times \mathbb{Z}$만큼 옮기는 평행이동이고, $\operatorname{Deck}(E_2) \cong \mathbb{Z} \times \mathbb{Z}$이다. $\mathbb{R} \times \mathbb{R}$은 단일연결이고, $\mathbb{T} \times \mathbb{T}$는 국소 경로연결이다.
2. (뒤집으며 옮기기) $(s, t) \in \mathbb{R} \times \mathbb{R}$에서의 값이
   $$
   \begin{aligned}
   \alpha(s, t) &= (s + 1, -t), \\
   \beta(s, t) &= (s, t + 1)
   \end{aligned}
   $$
   인 $\alpha, \beta \in S_{\mathbb{R} \times \mathbb{R}}$에 대하여 $\Gamma = \langle \{\alpha, \beta\} \rangle$라 하자. 글자 $\alpha$, $\beta$, $\Gamma$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.
   - (i) 모든 정수 $m$, $n$에서 $\alpha^m \beta^n(s, t) = (s + m, (-1)^m(t + n))$이다. $\Gamma$의 모든 원소는 정확히 한 쌍의 정수 $m$, $n$에 대하여 $\alpha^m \beta^n$이다. 곱은
     $$
     \begin{aligned}
     &(\alpha^m \beta^n)(\alpha^k \beta^l) \\
     &\quad = \alpha^{m + k} \beta^{(-1)^k n + l}
     \end{aligned}
     $$
     이다. 특히 $\alpha \beta \alpha^{-1} = \beta^{-1}$이고 $\Gamma$는 아벨군이 아니다.
   - (ii) $\Gamma$의 $\mathbb{R} \times \mathbb{R}$ 위의 작용 $\gamma \cdot x = \gamma(x)$는 판을 가르는 작용이다. 궤도공간 $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$은 콤팩트하고, 하우스도르프 공간이며, 경로연결이고 국소 경로연결이다.
   - (iii) $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$의 모든 점에서의 기본군은 $\Gamma$와 동형이다. 따라서 $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$은 $\mathbb{T} \times \mathbb{T}$와 위상동형이 아니다.
3. (실사영공간) $n$이 자연수라 하고, 군 $\{1, -1\}$이 $\mathbb{S}^n$에 $\varepsilon \cdot x = \varepsilon x$로 작용하게 하자. 이 작용의 궤도공간을 **$n$차원 실사영공간**(real projective space)이라 하고 $\mathbb{R}\mathrm{P}^n$으로 쓴다. 그 점은 $\{x, -x\}$, $x \in \mathbb{S}^n$이다.
   - (i) 이것은 판을 가르는 작용이다. 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 장수가 $2$인 피복 사상이고, 그 덮개 변환은 항등함수와 $x$를 $-x$로 보내는 함수 둘뿐이다.
   - (ii) $\mathbb{R}\mathrm{P}^n$은 콤팩트하고, 하우스도르프 공간이며, 경로연결이다. $\mathbb{S}^n$과 $\mathbb{R}\mathrm{P}^n$은 국소 경로연결이다.
   - (iii) $n \ge 2$이면 $\mathbb{R}\mathrm{P}^n$의 모든 점에서의 기본군은 $\{1, -1\}$과 동형이고, 따라서 원소가 둘인 군이다.
   - (iv) $\mathbb{R}\mathrm{P}^1 \simeq \mathbb{T}$이고, $\mathbb{R}\mathrm{P}^1$의 모든 점에서의 기본군은 $\mathbb{Z}$와 동형이다.
   - (v) $\mathbb{R}\mathrm{P}^3 \simeq \operatorname{SO}(3)$이다. $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$은 국소 경로연결이다. 여기서 $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$의 위상은 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 것이다.
4. (고정점이 있는 작용) 군 $\{1, -1\}$이 $\mathbb{R}$에 $\varepsilon \cdot t = \varepsilon t$로 작용하면, 이것은 위상동형사상으로 작용하지만 판을 가르는 작용이 아니다. 표준 몫사상 $\mathbb{R} \to \{1, -1\} \backslash \mathbb{R}$은 피복 사상이 아니다.
:::

:::english
Actions by homeomorphisms, covering space actions and orbit spaces $G \backslash Y$ are as in the entry on coverings from group actions; deck transformations, covering maps, numbers of sheets and fundamental groups are as in the corresponding entries. The circle $\mathbb{T}$, the map $e : \mathbb{R} \to \mathbb{T}$, the torus $\mathbb{T} \times \mathbb{T}$ and the unit sphere $\mathbb{S}^n$ are as in their entries. The product $\mathbb{R} \times \mathbb{R}$ has its usual topology, and $d_{\max}$ is the max metric. For an integer $m$, $(-1)^m$ is $1$ if $m$ is even and $-1$ if $m$ is odd. The set $\{1, -1\}$ is a group under multiplication.

1. (Torus) Let $\mathbb{Z} \times \mathbb{Z}$ act on $\mathbb{R} \times \mathbb{R}$ by $(m, n) \cdot (s, t) = (s + m, t + n)$. (i) This is a covering space action. The map $E_2 : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$, $E_2(s, t) = (e(s), e(t))$, is a covering map, and sending the orbit of $(s, t)$ to $E_2(s, t)$ is a homeomorphism from the orbit space to $\mathbb{T} \times \mathbb{T}$. (ii) The deck transformations of $E_2$ are exactly the translations by $(m, n) \in \mathbb{Z} \times \mathbb{Z}$, and $\operatorname{Deck}(E_2) \cong \mathbb{Z} \times \mathbb{Z}$. The space $\mathbb{R} \times \mathbb{R}$ is simply connected, and $\mathbb{T} \times \mathbb{T}$ is locally path-connected.
2. (Moving with a flip) Let $\alpha, \beta \in S_{\mathbb{R} \times \mathbb{R}}$ be given by $\alpha(s, t) = (s + 1, -t)$ and $\beta(s, t) = (s, t + 1)$, and let $\Gamma = \langle \{\alpha, \beta\} \rangle$. The letters $\alpha$, $\beta$, $\Gamma$ keep this meaning in this entry and wherever it is cited. (i) For all integers $m$, $n$ we have $\alpha^m \beta^n(s, t) = (s + m, (-1)^m(t + n))$. Every element of $\Gamma$ is $\alpha^m \beta^n$ for exactly one pair of integers $m$, $n$. Products are given by $(\alpha^m \beta^n)(\alpha^k \beta^l) = \alpha^{m + k} \beta^{(-1)^k n + l}$. In particular $\alpha \beta \alpha^{-1} = \beta^{-1}$, and $\Gamma$ is not abelian. (ii) The action $\gamma \cdot x = \gamma(x)$ of $\Gamma$ on $\mathbb{R} \times \mathbb{R}$ is a covering space action. The orbit space $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$ is compact, Hausdorff, path-connected and locally path-connected. (iii) The fundamental group of $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$ at every point is isomorphic to $\Gamma$. Hence $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$ is not homeomorphic to $\mathbb{T} \times \mathbb{T}$.
3. (Real projective space) Let $n$ be a natural number and let the group $\{1, -1\}$ act on $\mathbb{S}^n$ by $\varepsilon \cdot x = \varepsilon x$. The orbit space of this action is called **$n$-dimensional real projective space** and written $\mathbb{R}\mathrm{P}^n$. Its points are the sets $\{x, -x\}$, $x \in \mathbb{S}^n$. (i) This is a covering space action. The canonical quotient map $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$ is a covering map with $2$ sheets, and its only deck transformations are the identity map and the map sending $x$ to $-x$. (ii) $\mathbb{R}\mathrm{P}^n$ is compact, Hausdorff and path-connected. $\mathbb{S}^n$ and $\mathbb{R}\mathrm{P}^n$ are locally path-connected. (iii) If $n \ge 2$, the fundamental group of $\mathbb{R}\mathrm{P}^n$ at every point is isomorphic to $\{1, -1\}$, hence a group with two elements. (iv) $\mathbb{R}\mathrm{P}^1 \simeq \mathbb{T}$, and the fundamental group of $\mathbb{R}\mathrm{P}^1$ at every point is isomorphic to $\mathbb{Z}$. (v) $\mathbb{R}\mathrm{P}^3 \simeq \operatorname{SO}(3)$, and $\operatorname{SU}(2)$ and $\operatorname{SO}(3)$ are locally path-connected, where $\operatorname{SU}(2)$ and $\operatorname{SO}(3)$ have the topology used in the entry on the covering of $\operatorname{SO}(3)$ by $\operatorname{SU}(2)$.
4. (An action with a fixed point) If the group $\{1, -1\}$ acts on $\mathbb{R}$ by $\varepsilon \cdot t = \varepsilon t$, it acts by homeomorphisms, but the action is not a covering space action. The canonical quotient map $\mathbb{R} \to \{1, -1\} \backslash \mathbb{R}$ is not a covering map.
:::

## 직관

(1)과 (2)는 평면을 한 칸짜리 정사각형의 무늬로 채우는 두 방법입니다. 두 방향으로 그대로 옮기며 채우면, 정사각형의 마주 보는 변이 같은 방향으로 맞붙어 원환면이 됩니다. (2)에서는 오른쪽으로 한 칸 갈 때마다 무늬가 위아래로 뒤집힙니다. 위로 한 칸 가는 것은 그대로입니다.

뒤집기가 끼어들면 움직이는 순서가 문제가 됩니다. 위로 한 칸 옮긴 뒤 오른쪽으로 뒤집으며 옮긴 것과, 순서를 바꾼 것은 다른 점으로 갑니다. 이것이 $\alpha\beta\alpha^{-1} = \beta^{-1}$이고, 평면이 단일연결이므로 이 군이 그대로 궤도공간의 기본군이 됩니다. 두 공간은 한 점의 둘레만 보면 어디나 평면과 같지만, 기본군이 한쪽은 아벨군이고 다른 쪽은 아니어서 서로 다른 공간입니다.

(3)의 실사영공간은 구면에서 마주 보는 두 점을 같은 점으로 본 것입니다. 북극에서 남극으로 가는 연속 경로는 $\mathbb{R}\mathrm{P}^n$에서는 닫힌 연속 경로입니다. $n \ge 2$이면 이것은 한 점으로 줄일 수 없지만 두 번 이어 돌면 줄일 수 있습니다. 들어올리면 한 번은 반대편에서 끝나고 두 번은 제자리로 돌아오기 때문입니다.

$n = 1$에서 결과가 달라지는 것은 원이 단일연결이 아니기 때문입니다. 원의 마주 보는 점을 붙이면 반 바퀴가 새 한 바퀴가 되어 다시 원이 됩니다. [[antipodal-quotient-of-the-circle|원의 대척점을 붙인 몫공간]]에서 $\mathbb{T}$에 대하여 본 것과 같은 계산입니다.

## 증명

:::idea
세 작용 모두 항등원이 아닌 원소가 고정점을 갖지 않는다. (1)과 (2)에서는 모든 점이 $d_{\max}$로 $1$ 이상 옮겨지므로 반지름이 $\tfrac{1}{2}$인 공을 쓰고, (3)에서는 군이 유한군이라는 것을 쓴다. 기본군은 군의 작용으로 얻는 피복의 (4)로 읽고, 원환면, 원, $\operatorname{SO}(3)$과의 위상동형은 같은 항목의 (6)으로 얻는다.
:::

:::hint
(2)의 (i)에서 정수 $m$을, $(s, t)$를 $(s + m, (-1)^m t)$로 보내는 함수로 보내는 대응은 $\mathbb{Z}$에서 나가는 준동형인가? $1$에서의 값은 무엇인가?
:::

:::hint
(2)의 하우스도르프 성질에서, 반지름이 $\tfrac{1}{2}$인 공 안에 같은 궤도의 점이 둘 들 수 있는가?
:::

:::hint
(3)의 $\mathbb{S}^n$이 국소 경로연결임은 $\mathbb{R}^{n+1}$의 작은 공을 $x$에서의 값이 $\lVert x \rVert^{-1}x$인 함수로 구면에 옮겨 보이십시오.
:::

:::proof
아래에서 "작용 (4)"는 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 번호, "사상 (2)"는 [[maps-of-coverings|피복 공간 사이의 사상]]의 번호이다.

**멀리 옮기는 작용.** 다음을 (1)과 (2)에서 쓴다. 군 $G$가 $\mathbb{R} \times \mathbb{R}$에 작용하고, 모든 $g \in G$와 $x, y \in \mathbb{R} \times \mathbb{R}$에서 $d_{\max}(g \cdot x, g \cdot y) = d_{\max}(x, y)$이며, 항등원이 아닌 모든 $g$와 모든 $x$에서 $d_{\max}(g \cdot x, x) \ge 1$이라 하자.

*판을 가른다.* [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 $G$는 위상동형사상으로 작용한다. $x$에 대하여 $V = B(x, \tfrac{1}{2})$이라 하자. $g$가 항등원이 아니고 $v \in V$, $g \cdot v \in V$이면 $d_{\max}(g \cdot v, v) \le d_{\max}(g \cdot v, x) + d_{\max}(x, v) < 1$이므로 어긋난다. 따라서 $g \cdot V \cap V = \emptyset$이다.

*궤도공간은 하우스도르프이다.* $x$와 $y$의 궤도가 다르다고 하자. $g \cdot x$와 $h \cdot x$가 $B(y, \tfrac{1}{2})$의 서로 다른 점이면 $g \ne h$이고, 둘 사이의 거리는 $1$보다 작은데 $d_{\max}(g \cdot x, h \cdot x) = d_{\max}((gh^{-1}) \cdot (h \cdot x), h \cdot x) \ge 1$이므로 어긋난다. 따라서 $x$의 궤도의 점은 $B(y, \tfrac{1}{2})$에 많아야 하나 든다. 그런 점 $z$가 있으면 $z \ne y$이므로 $\delta = d_{\max}(z, y)$로, 없으면 $\delta = \tfrac{1}{2}$로 두자. 그러면 $0 < \delta \le \tfrac{1}{2}$이고 모든 $g \in G$에서 $d_{\max}(g \cdot x, y) \ge \delta$이다. $A = B(x, \tfrac{\delta}{2})$, $B = B(y, \tfrac{\delta}{2})$라 하면 작용 (1)에 의해 $q(A)$, $q(B)$는 열린집합이고 각각 $q(x)$, $q(y)$를 원소로 갖는다. $q(u) = q(v)$인 $u \in A$, $v \in B$가 있으면 $v = g \cdot u$인 $g$가 있어
$$
\begin{aligned}
&d_{\max}(g \cdot x, y) \\
&\quad \le d_{\max}(g \cdot x, g \cdot u) + d_{\max}(v, y) \\
&\quad < \tfrac{\delta}{2} + \tfrac{\delta}{2} = \delta
\end{aligned}
$$
이므로 어긋난다. 따라서 $q(A) \cap q(B) = \emptyset$이다.

**(1)의 증명.** (i) $(0, 0) \cdot (s, t) = (s, t)$이고 $(m, n)$만큼 옮긴 뒤 $(k, l)$만큼 옮긴 것은 $(k + m, l + n)$만큼 옮긴 것이므로 작용이다. 평행이동은 $d_{\max}$를 바꾸지 않고, $(m, n) \ne (0, 0)$이면 $|m|$과 $|n|$ 가운데 적어도 하나가 $1$ 이상이므로 모든 점이 $1$ 이상 옮겨진다. 따라서 판을 가르는 작용이다. $e$는 연속인 전사이고 피복 사상이므로([[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)) [[number-of-sheets|피복 사상의 장수]]의 (3)의 (i)에 의해 열린 사상이다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (iv)에 의해 $E_2$는 열린 사상인 연속 전사이다. $E_2(s, t) = E_2(s', t')$인 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 정확히 $s' - s$와 $t' - t$가 둘 다 정수일 때, 곧 $(s', t')$이 $(s, t)$의 궤도에 들 때이다. 작용 (6)이 결론이다.

(ii) $\mathbb{R}$은 단일연결이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) [[fundamental-group-of-a-product|곱공간의 기본군]]의 (5)의 (i)에 의해 $\mathbb{R} \times \mathbb{R}$은 단일연결이고, 따라서 경로연결이고 연결이다([[path-connected-space|경로연결 공간]]의 (3)). 작용 (6)과 (3)에 의해 $\operatorname{Deck}(E_2)$는 이 작용의 평행이동 전체이고 $\mathbb{Z} \times \mathbb{Z}$와 동형이다. [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (3)에 의해 $\mathbb{R} \times \mathbb{R}$은 국소 경로연결이므로 사상 (2)에 의해 $\mathbb{T} \times \mathbb{T}$도 그렇다.

**(2)의 증명.** (i) $\alpha$는 전단사이고 그 역함수는 $(s, t)$를 $(s - 1, -t)$로 보낸다. $\beta$의 역함수는 $(s, t)$를 $(s, t - 1)$로 보낸다. 정수 $m$, $n$에 대하여 $u_m(s, t) = (s + m, (-1)^m t)$, $w_n(s, t) = (s, t + n)$이라 하자. $(-1)^{j + k} = (-1)^j(-1)^k$이므로 $u_j \circ u_k = u_{j + k}$이고, $w_j \circ w_k = w_{j + k}$이다. $u_1 = \alpha$, $w_1 = \beta$이므로 [[group-homomorphism|군 준동형]]의 (7)의 (iii)에 의해 $u_m = \alpha^m$, $w_n = \beta^n$이다. 따라서 $\alpha^m \beta^n(s, t) = u_m(s, t + n) = (s + m, (-1)^m(t + n))$이다.

$\beta^n \alpha^k(s, t) = (s + k, (-1)^k t + n)$이고 $(-1)^k(-1)^k = 1$이므로 이것은 $(s + k, (-1)^k(t + (-1)^k n))$, 곧 $\alpha^k \beta^{(-1)^k n}(s, t)$이다. 따라서
$$
\begin{aligned}
&(\alpha^m \beta^n)(\alpha^k \beta^l) \\
&\quad = \alpha^m \alpha^k \beta^{(-1)^k n} \beta^l \\
&\quad = \alpha^{m + k} \beta^{(-1)^k n + l}
\end{aligned}
$$
이다([[laws-of-exponents|지수법칙]]의 (1)). $H = \{\alpha^m \beta^n : m, n \in \mathbb{Z}\}$라 하자. $H$는 항등함수 $\alpha^0\beta^0$을 원소로 갖고 곱에 대해 닫혀 있다. $(\alpha^m \beta^n)^{-1} = \beta^{-n}\alpha^{-m} = \alpha^{-m}\beta^{-(-1)^m n}$이므로 역원에 대해서도 닫혀 있다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $H$는 부분군이고 $\alpha, \beta \in H$이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\Gamma \subseteq H$이다. $\alpha, \beta \in \Gamma$이므로 $H \subseteq \Gamma$이고, $\Gamma = H$이다. $\alpha^m \beta^n(0, 0) = (m, (-1)^m n)$이므로 $m$, $n$은 하나로 정해진다. 곱의 식에서 $\beta\alpha^{-1} = \alpha^{-1}\beta^{-1}$이므로 $\alpha\beta\alpha^{-1} = \beta^{-1}$이다. $\beta^{-1} \ne \beta$이므로 $\alpha\beta \ne \beta\alpha$이다.

(ii) 작용이라는 것은 [[group-action-examples|군의 작용의 예]]의 (2)이다. $\gamma = \alpha^m \beta^n$이라 하자. $(s, t)$와 $(s', t')$의 상은 첫째 성분의 차가 $s - s'$, 둘째 성분의 차가 $(-1)^m(t - t')$이므로 $\gamma$는 $d_{\max}$를 바꾸지 않는다. $\gamma$가 항등원이 아니면 $m \ne 0$이거나, $m = 0$이고 $n \ne 0$이다. 앞의 경우 첫째 성분이 $|m| \ge 1$만큼, 뒤의 경우 둘째 성분이 $|n| \ge 1$만큼 바뀐다. 따라서 판을 가르는 작용이고 궤도공간은 하우스도르프이다.

$q$를 표준 몫사상이라 하자. $(s, t) \in \mathbb{R} \times \mathbb{R}$이면 [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $0 \le s + m \le 1$인 정수 $m$과 $0 \le (-1)^m t + n \le 1$인 정수 $n$이 있고, $\beta^n \alpha^m(s, t) = (s + m, (-1)^m t + n)$이다. 곧 모든 궤도가 $[0, 1] \times [0, 1]$과 만나므로 궤도공간은 $q([0, 1] \times [0, 1])$이다. $[0, 1] \times [0, 1]$은 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)과 [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (4)에 의해 콤팩트하고, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 궤도공간도 콤팩트하다. $\mathbb{R} \times \mathbb{R}$이 경로연결이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 궤도공간도 경로연결이다. 작용 (2)에 의해 $q$는 피복 사상이므로 사상 (2)에 의해 궤도공간은 국소 경로연결이다.

(iii) $\mathbb{R} \times \mathbb{R}$은 단일연결이고 궤도공간의 모든 점은 $q(y_0)$의 꼴이므로 앞의 것은 작용 (4)의 (iii)이다. $\mathbb{T} \times \mathbb{T}$의 기본군은 어느 점에서나 $\mathbb{Z} \times \mathbb{Z}$와 동형이어서 아벨군이고([[fundamental-group-of-torus|원환면의 기본군]]의 (4)), $\Gamma$는 아벨군이 아니다. 위상동형인 두 공간의 대응하는 점에서의 기본군은 동형이므로([[induced-homomorphism|연속사상이 유도하는 준동형]]의 (4)) [[group-isomorphism|군의 동형]]의 (3)의 (i)에 의해 두 공간은 위상동형이 아니다.

**(3)의 증명.** (i) $\lVert \varepsilon x \rVert = \lVert x \rVert$이므로([[norm-in-inner-product-space|내적공간의 노름]]의 (3)) $\varepsilon x \in \mathbb{S}^n$이고, $1x = x$, $(\varepsilon\varepsilon')x = \varepsilon(\varepsilon' x)$이므로 작용이다. $\lVert \varepsilon x - \varepsilon y \rVert = \lVert x - y \rVert$이므로 각 원소의 함수는 연속이다. $-x = x$이면 $2x$가 영벡터이므로 $x$가 영벡터이고, $\lVert x \rVert = 1$과 어긋난다. $\mathbb{S}^n$은 거리공간이므로 하우스도르프 공간이다([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)). 작용 (5)에 의해 판을 가르는 작용이고 $\mathbb{R}\mathrm{P}^n$은 하우스도르프 공간이다. 작용 (2)에 의해 몫사상 $q$는 피복 사상이고 섬유의 크기는 $|\{1, -1\}| = 2$이다. $\mathbb{S}^n$은 $n \ge 1$이므로 경로연결이고([[sphere-is-simply-connected|구면의 단일연결]]의 (1)) 따라서 연결이며, 덮개 변환은 작용 (3)에서 나온다.

(ii) $\mathbb{S}^n$은 콤팩트하고([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (1)) 경로연결이므로 그 연속 상 $\mathbb{R}\mathrm{P}^n$도 그렇다.

$\mathbb{S}^n$이 국소 경로연결임을 보인다. $x \in \mathbb{S}^n$이고 $N$이 $\mathbb{S}^n$에서 $x$의 근방이라 하자. $D = \mathbb{R}^{n+1} - \{0\}$이라 하고 $\rho : D \to \mathbb{S}^n$을 단위구면 항목의 함수 $\rho(z) = \lVert z \rVert^{-1}z$라 하자. $\rho$는 연속이고 $\rho(x) = x$이다. 한 점 집합은 닫혀 있으므로([[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)) $D$는 $\mathbb{R}^{n+1}$의 열린집합이고, $\rho^{-1}(N)$은 $D$의, 따라서 $\mathbb{R}^{n+1}$의 열린집합이다([[subspace-topology|부분공간 위상]]의 (3)의 (ii)). 그러므로 $B = B(x, r) \subseteq \rho^{-1}(N)$인 $r > 0$이 있다. $V = \rho(B)$라 하면 $x \in V \subseteq N$이다.

$B$는 볼록하므로([[convex-set|볼록집합]]의 (3)) $B$의 두 점 $z$, $w$에 대하여 $t \in [0, 1]$에서의 값이 $(1 - t)z + tw$인 함수의 값은 모두 $B$에 든다. 이 함수는 두 값 사이의 거리가 $|t - t'|\,\lVert w - z \rVert$이므로 연속이고, $z$에서 $w$로 가는 $B$의 연속 경로이다. 따라서 $B$는 경로연결이고 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (2)에 의해 $V$는 경로연결이다. $V$는 $\mathbb{S}^n$의 열린집합이다. $y \in V$이면 $y = \rho(b)$인 $b \in B$가 있고 $c = \lVert b \rVert > 0$에 대하여 $b = cy$이다. $z$를 $cz$로 보내는 함수 $\mathbb{S}^n \to \mathbb{R}^{n+1}$은 연속이므로 $\{z \in \mathbb{S}^n : cz \in B\}$는 $y$가 드는 $\mathbb{S}^n$의 열린집합이고, 그 원소 $z$는 $z = \rho(cz) \in V$이다. [[neighborhood|근방]]의 (3)에 의해 $V$는 열린집합이다. 곧 $V$는 $N$에 포함되고 경로연결인 $x$의 근방이다. $\mathbb{R}\mathrm{P}^n$이 국소 경로연결인 것은 사상 (2)이다.

(iii) $n \ge 2$이면 $\mathbb{S}^n$은 단일연결이므로([[sphere-is-simply-connected|구면의 단일연결]]의 (4)) 작용 (4)의 (iii)이다.

(iv) $\varpi$를 $\mathbb{S}^1$에서 $\mathbb{T}$로의 함수로 본 것은 위상동형사상이고(단위구면의 (5)), $q_2(z) = z^2$인 $q_2 : \mathbb{T} \to \mathbb{T}$는 피복 사상이므로 열린 사상인 연속 전사이다(피복 사상의 장수의 (3)의 (i)과 (4)의 (i)). 따라서 $f = q_2 \circ \varpi : \mathbb{S}^1 \to \mathbb{T}$도 열린 사상인 연속 전사이다. $z, w \in \mathbb{T}$에 대하여 $z^2 = w^2$인 것은 $(z - w)(z + w) = 0$인 것, 곧 $w = z$이거나 $w = -z$인 것이고, $\varpi(-x) = -\varpi(x)$이며 $\varpi$는 단사이다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1), (2)). 따라서 $f(x) = f(y)$인 것은 정확히 $y = x$이거나 $y = -x$일 때이고, 작용 (6)에 의해 $\mathbb{R}\mathrm{P}^1 \simeq \mathbb{T}$이다. 기본군은 [[fundamental-group-of-circle|원의 기본군]]의 (6)과 연속사상이 유도하는 준동형의 (4)에서 나온다.

(v) [[unit-quaternions|단위 사원수와 SU(2)]]의 (2)의 $\vartheta : \mathbb{S}^3 \to \operatorname{SU}(2)$는 위상동형사상이고 $\vartheta(-x) = -\vartheta(x)$이다. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 연속인 전사이고 열린 사상이며, $\Phi_{\mathrm{rot}}(q) = \Phi_{\mathrm{rot}}(q')$인 것은 정확히 $q' = q$이거나 $q' = -q$일 때이다([[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (1), (2), (3)). 따라서 $f = \Phi_{\mathrm{rot}} \circ \vartheta$는 열린 사상인 연속 전사이고 $f(x) = f(y)$인 것은 정확히 $y = x$이거나 $y = -x$일 때이다. 작용 (6)에 의해 $\mathbb{R}\mathrm{P}^3 \simeq \operatorname{SO}(3)$이고 $f$는 피복 사상이다. $\mathbb{S}^3$이 국소 경로연결이므로 사상 (2)를 $f$에 쓰면 $\operatorname{SO}(3)$이, 다시 $\Phi_{\mathrm{rot}}$에 쓰면 $\operatorname{SU}(2)$가 국소 경로연결이다.

**(4)의 증명.** $|\varepsilon t - \varepsilon t'| = |t - t'|$이므로 위상동형사상으로 작용한다. $(-1) \cdot 0 = 0$이므로 $0$이 드는 모든 $V$에서 $0 \in (-1) \cdot V \cap V$이고, 판을 가르는 작용이 아니다. 궤도공간은 $\mathbb{R}$의 연속 상이므로 경로연결이다. $0$의 궤도는 $\{0\}$이고 $1$의 궤도는 $\{1, -1\}$이므로 표준 몫사상의 섬유 가운데 원소가 하나인 것과 둘인 것이 있다. 피복 사상의 장수의 (1)에 의해 이것은 피복 사상이 아니다.
:::

## 예시와 반례

:::example[$\Gamma$의 한 원소가 옮기는 점]
$\alpha\beta$와 $\beta\alpha$로 점 $(\tfrac{1}{4}, \tfrac{1}{3})$을 옮겨 봅시다. $\alpha\beta$는 $\beta$를 먼저 쓰므로 $(\tfrac{1}{4}, \tfrac{4}{3})$을 거쳐 $(\tfrac{5}{4}, -\tfrac{4}{3})$으로 갑니다. $\beta\alpha$는 $(\tfrac{5}{4}, -\tfrac{1}{3})$을 거쳐 $(\tfrac{5}{4}, \tfrac{2}{3})$으로 갑니다. (2)의 (i)의 식에 $m = 0$, $n = 1$, $k = 1$, $l = 0$을 넣으면 $\beta\alpha = \alpha\beta^{-1}$이고, $\alpha\beta^{-1}(\tfrac{1}{4}, \tfrac{1}{3}) = (\tfrac{5}{4}, -(\tfrac{1}{3} - 1)) = (\tfrac{5}{4}, \tfrac{2}{3})$으로 맞습니다.

세 점 $(\tfrac{1}{4}, \tfrac{1}{3})$, $(\tfrac{5}{4}, -\tfrac{4}{3})$, $(\tfrac{5}{4}, \tfrac{2}{3})$은 $\Gamma$의 같은 궤도에 듭니다. 그 가운데 $[0, 1] \times [0, 1]$의 점은 첫째 것뿐입니다.
:::

:::example[$\mathbb{R}\mathrm{P}^2$에서 두 번 돌면 줄어드는 길]
$q : \mathbb{S}^2 \to \mathbb{R}\mathrm{P}^2$를 표준 몫사상이라 하고, $s \in [0, 1]$에서의 값이 $(\cos(\pi s), \sin(\pi s), 0)$인 $\mathbb{S}^2$의 연속 경로를 $\sigma$라 합시다. $\sigma$는 $e_1$에서 $-e_1$로 가고, $\gamma = q \circ \sigma$는 $x_0 = q(e_1)$에서의 닫힌 연속 경로입니다. $\sigma$는 $e_1$에서 시작하는 $\gamma$의 들어올림이므로 $e_1 \cdot [\gamma] = -e_1$이고, [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 (4)의 $\Psi$에서 $\Psi([\gamma]) = -1$입니다. $\Psi$는 동형사상이므로 $[\gamma]$는 항등원이 아니고, $\Psi([\gamma][\gamma]) = (-1)(-1) = 1$이므로 $[\gamma][\gamma]$는 항등원입니다.
:::

:::counterexample[$n = 1$일 때의 실사영공간의 기본군]
(3)의 (iii)에서 $n \ge 2$라는 가정을 뺄 수 없습니다. (iv)에 의해 $\mathbb{R}\mathrm{P}^1$의 기본군은 $\mathbb{Z}$와 동형이고 무한군입니다. 작용 자체는 $n = 1$에서도 판을 가르며, 달라지는 것은 $\mathbb{S}^1$이 단일연결이 아니라는 것뿐입니다. 이때 $\Psi : \pi_1(\mathbb{R}\mathrm{P}^1, x_0) \to \{1, -1\}$은 전사이지만 단사가 아니고, 그 핵은 $\pi_1(\mathbb{S}^1, y_0)$의 상인 지표가 $2$인 부분군입니다.
:::

## 확인 질문

:::check[$n = 0$이면 (3)은 어떻게 되는가?]
$\mathbb{S}^0 = \{e_1, -e_1\}$은 두 점의 이산공간이고, $\{1, -1\}$의 작용은 두 점을 맞바꿉니다. 판을 가르는 작용이고 궤도공간은 한 점입니다. 몫사상은 장수가 $2$인 피복 사상이고 덮개 변환도 둘입니다. 다만 $\mathbb{S}^0$은 연결이 아니므로 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 (3)과 (4)를 쓸 수 없습니다. 실제로 한 점 공간의 기본군은 원소가 하나뿐이어서 $\{1, -1\}$로 가는 전사가 없습니다.
:::

:::check[$m$이 짝수인 $\alpha^m\beta^n$ 전체가 이루는 부분군의 궤도공간은 무엇인가?]
원환면과 위상동형입니다. $m = 2k$이면 $\alpha^{2k}\beta^n(s, t) = (s + 2k, t + n)$은 평행이동이므로, 이런 원소 전체 $\Gamma_0$은 합성과 역함수에 대해 닫혀 있는 $\Gamma$의 부분군입니다. $\Gamma$의 작용이 판을 가르므로 $\Gamma_0$의 작용도 같은 열린집합 $V$로 판을 가릅니다. $(s, t)$를 $(s/2, t)$로 보내는 함수는 $\mathbb{R} \times \mathbb{R}$에서 자신으로 가는 위상동형사상이므로 $(s, t)$를 $(e(s/2), e(t))$로 보내는 함수는 열린 사상인 연속 전사이고, 두 점의 값이 같은 것은 정확히 첫째 성분의 차가 짝수인 정수이고 둘째 성분의 차가 정수일 때입니다. 군의 작용으로 얻는 피복의 (6)에 의해 $\Gamma_0 \backslash (\mathbb{R} \times \mathbb{R}) \simeq \mathbb{T} \times \mathbb{T}$입니다.
:::
