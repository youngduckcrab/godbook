---
title: 호모토피는 동치관계이다
title_en: Homotopy Is an Equivalence Relation
aliases: [호모토피의 동치관계, 경로 호모토피는 동치관계, 경로류는 동치류, homotopy is an equivalence relation, path homotopy is an equivalence relation]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 두 연속함수가 호모토픽이라는 관계와 두 연속 경로가 경로 호모토픽이라는 관계는 동치관계이고, 경로류는 그 동치류라는 정리. 시각을 거꾸로 돌린 함수와 시각을 두 배로 빠르게 해 이어 붙인 함수가 연속이라는 도구, 호모토피와 합성이 양립한다는 것도 함께 진술한다.
requires: [set, subset, power-set, function, function-composition, cartesian-product, recursion-theorem, real-number-arithmetic, order-properties-of-reals, interval, relation, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, equivalence-classes-form-a-partition, adding-or-removing-an-element, topological-space, closed-set, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, open-and-closed-sets-of-reals, homeomorphism, homeomorphism-examples, pasting-lemma, product-topology, maps-into-a-product, continuous-path, topology-examples, connected-space, totally-disconnected-space, homotopy-of-maps, straight-line-homotopy, path-homotopy]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Lemma 와 그 증명 (content/homotopy.tex:35–50), Example euclidean-path-homotopy (51–62), homotopy class 의 문단 (73); The subspace topology 절의 Remark pasting-closed (content/topological-spaces.tex:447–452); exercises.tex 의 Set #4, 연습문제 4.4 (146)"
    checked: original
    note: "(3)과 (4)는 출처 Lemma(homotopy.tex:35–37: 호모토피 ∼ 와 경로 호모토피 ∼_p 는 동치관계이다)와 같다. 출처의 증명(38–50)은 반사성에 F(x, t) = f(x), 대칭성에 G(x, t) = F(x, 1 − t), 추이성에 t ∈ [0, 1/2] 에서 F(x, 2t), t ∈ [1/2, 1] 에서 G(x, 2t − 1) 인 H 를 쓰고 H 의 연속을 Remark pasting-closed 로 얻으며, 같은 함수가 경로 호모토피에서도 경로 호모토피라고 적는다. 이 항목의 (1)과 (2)는 이 두 함수의 연속을 따로 진술한 것이고 증명의 길은 같다. 출처는 G 가 연속함수의 합성이어서 연속이라고 적는다(43줄). (5)는 출처가 [γ] 를 경로 호모토피의 동치류라 부르는 문단(73)과 같다. 반례 '호모토피의 동치류와 경로류는 다르다'가 ℝ 에 대해 하는 두 말은 출처 Example euclidean-path-homotopy(51–62)가 ℝⁿ 으로 가는 함수의 호모토피 동치류는 하나뿐이고(57), x 에서 y 로 가는 경로의 경로 호모토피 동치류도 하나뿐이라고(59) 적는 것과 같은 대상이다. 예시 '이산공간의 경로류'는 출처 연습문제 4.4(exercises.tex:146: x ∈ ℚ 에서 π₁(ℚ, x) 를 구하라)와 같은 발상(완전 비연결 공간의 연속 경로는 상수)이다."
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 ex_homotopyEquivalence, source/exercises-chap4.ptx:589–595; Cauchy's Theorem 절의 G-homotopic 의 정의, source/sec_cauchythm.ptx:10–32"
    checked: original
    note: "출처의 연습문제 ex_homotopyEquivalence 는 영역 G 안의 닫힌 경로 사이의 관계 ∼_G(G-homotopic: 연속 h : [0, 1]² → G 가 h(t, 0) = γ₀(t), h(t, 1) = γ₁(t), h(0, s) = h(1, s) 를 만족한다)가 동치관계임을 보이라고 한다. 출처의 관계는 닫힌 경로 사이의 것이고 끝점을 붙잡지 않으므로 이 항목의 (3), (4)의 관계와 다르지만, 증명의 발상(거꾸로 돌리기와 두 배로 빠르게 이어 붙이기)은 같다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절의 경로류의 집합 π(X)(x₀, x₁) 의 문단, p. 2"
    checked: original
    note: "출처는 π(X)(x₀, x₁) 을 x₀ 에서 x₁ 로 가는 경로의 경로류(homotopy class) 전체의 집합으로, [u] 를 경로 u 를 품는 경로류로 쓴다. (5)의 경로류와 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
호모토피와 호모토픽은 [[homotopy-of-maps]]의 것이고, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 연속 경로는 [[continuous-path]]의 것이다. 동치관계와 동치류는 [[equivalence-relation]], [[equivalence-class]]의 것이고, 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 닫힌구간 $[0, 1]$, $[0, \tfrac{1}{2}]$, $[\tfrac{1}{2}, 1]$([[interval]])에는 보통 위상의 $\mathbb{R}$의 부분공간 위상을 주고, 두 위상공간의 곱집합에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 아래에서 $X$, $Y$, $W$, $Z$는 위상공간이다.

1. (시각을 거꾸로 돌리기)
   - (i) $F : Z \times [0, 1] \to Y$가 연속이면 $(z, t)$에서의 값이 $F(z, 1 - t)$인 함수 $Z \times [0, 1] \to Y$는 연속이다.
   - (ii) $F : [0, 1] \times Z \to Y$가 연속이면 $(s, z)$에서의 값이 $F(1 - s, z)$인 함수 $[0, 1] \times Z \to Y$는 연속이다.
2. (시각을 두 배로 빠르게 해 이어 붙이기)
   - (i) $F, G : Z \times [0, 1] \to Y$가 연속이고 $Z$의 모든 점 $z$에서 $F(z, 1) = G(z, 0)$이라 하자. 그러면 $0 \le t \le \tfrac{1}{2}$이면 $H(z, t) = F(z, 2t)$이고 $\tfrac{1}{2} \le t \le 1$이면 $H(z, t) = G(z, 2t - 1)$인 함수 $H : Z \times [0, 1] \to Y$가 있고 하나뿐이며($t = \tfrac{1}{2}$에서 두 식의 값은 $F(z, 1) = G(z, 0)$으로 같다), $H$는 연속이다.
   - (ii) $F, G : [0, 1] \times Z \to Y$가 연속이고 $Z$의 모든 점 $z$에서 $F(1, z) = G(0, z)$라 하자. 그러면 $0 \le s \le \tfrac{1}{2}$이면 $H(s, z) = F(2s, z)$이고 $\tfrac{1}{2} \le s \le 1$이면 $H(s, z) = G(2s - 1, z)$인 함수 $H : [0, 1] \times Z \to Y$가 있고 하나뿐이며, $H$는 연속이다.
3. (사상의 호모토피) $X$에서 $Y$로의 연속함수 전체의 집합을
   $$
   \begin{aligned}
   \mathcal{C} = \{&f \in \mathscr{P}(X \times Y) : \\
   &f \text{는 } X \text{에서 } Y \text{로의} \\
   &\text{연속함수}\}
   \end{aligned}
   $$
   라 하자. "$f$는 $g$와 호모토픽이다"로 정한 $\mathcal{C}$ 위의 관계는 동치관계이다. 자세히는, $f$, $g$, $h \in \mathcal{C}$에 대하여 다음이 성립한다.
   - (i) (반사성) $(x, t)$에서의 값이 $f(x)$인 함수는 $f$에서 $f$로의 호모토피이다.
   - (ii) (대칭성) $F$가 $f$에서 $g$로의 호모토피이면 $(x, t)$에서의 값이 $F(x, 1 - t)$인 함수는 $g$에서 $f$로의 호모토피이다.
   - (iii) (추이성) $F$가 $f$에서 $g$로의 호모토피이고 $G$가 $g$에서 $h$로의 호모토피이면, (2)의 (i)에서 $Z = X$로 둔 함수 $H$는 $f$에서 $h$로의 호모토피이다.
4. (경로 호모토피) $X$의 연속 경로 전체의 집합을
   $$
   \begin{aligned}
   \mathcal{A} = \{&\gamma \in \mathscr{P}([0, 1] \times X) : \\
   &\gamma \text{는 } X \text{의 연속 경로}\}
   \end{aligned}
   $$
   라 하자. "$\gamma$는 $\delta$와 경로 호모토픽이다"로 정한 $\mathcal{A}$ 위의 관계는 동치관계이다. 자세히는, (3)의 (i), (ii), (iii)의 세 함수에서 $X$ 자리에 $[0, 1]$을, $Y$ 자리에 $X$를 두면, 주어진 $F$, $G$가 경로 호모토피일 때 세 함수도 경로 호모토피이다. 곧 $\gamma$가 $x$에서 $y$로 가는 연속 경로이면 $(s, t)$에서의 값이 $\gamma(s)$인 함수는 $\gamma$에서 $\gamma$로의 경로 호모토피이고, $\gamma$에서 $\delta$로의 경로 호모토피 $F$에 대하여 $(s, t)$에서의 값이 $F(s, 1 - t)$인 함수는 $\delta$에서 $\gamma$로의 경로 호모토피이며, $\gamma$에서 $\delta$로의 경로 호모토피와 $\delta$에서 $\varepsilon$으로의 경로 호모토피로 (2)의 (i)처럼 만든 함수는 $\gamma$에서 $\varepsilon$으로의 경로 호모토피이다.
5. (경로류는 동치류이다) $\gamma \in \mathcal{A}$이면 경로류 $[\gamma]$는 (4)의 동치관계에 대한 $\gamma$의 동치류이다. 따라서 다음이 성립한다.
   - (i) $\gamma \in [\gamma]$이다.
   - (ii) $\gamma$, $\delta \in \mathcal{A}$이면 $[\gamma] = [\delta]$인 것은 정확히 $\gamma$가 $\delta$와 경로 호모토픽일 때이다.
   - (iii) 경로류 전체의 집합 $\{[\gamma] : \gamma \in \mathcal{A}\}$는 $\mathcal{A}$의 분할이다.
6. (호모토피와 합성의 양립) $f_0, f_1 : X \to Y$와 $g_0, g_1 : Y \to W$가 연속이고, $f_0$은 $f_1$과 호모토픽이며 $g_0$은 $g_1$과 호모토픽이라 하자. 그러면 $g_0 \circ f_0$은 $g_1 \circ f_1$과 호모토픽이다.
:::

:::english
Homotopies and "homotopic" are as in the entry on homotopies of continuous maps, path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies, and paths (continuous paths) as in the entry on paths in a topological space. Equivalence relations and equivalence classes are as in the entries on equivalence relations and equivalence classes, and the power set $\mathscr{P}$ as in the entry on power sets. The closed intervals $[0, 1]$, $[0, \tfrac{1}{2}]$, $[\tfrac{1}{2}, 1]$ carry the subspace topology of the usual topology of $\mathbb{R}$, and a product set of two topological spaces carries the product topology. Below, $X$, $Y$, $W$, $Z$ are topological spaces.

1. (Running time backwards)
   - (i) If $F : Z \times [0, 1] \to Y$ is continuous, then the function $Z \times [0, 1] \to Y$ whose value at $(z, t)$ is $F(z, 1 - t)$ is continuous.
   - (ii) If $F : [0, 1] \times Z \to Y$ is continuous, then the function $[0, 1] \times Z \to Y$ whose value at $(s, z)$ is $F(1 - s, z)$ is continuous.
2. (Gluing at double speed)
   - (i) Let $F, G : Z \times [0, 1] \to Y$ be continuous with $F(z, 1) = G(z, 0)$ for every point $z$ of $Z$. Then there is exactly one function $H : Z \times [0, 1] \to Y$ with $H(z, t) = F(z, 2t)$ for $0 \le t \le \tfrac{1}{2}$ and $H(z, t) = G(z, 2t - 1)$ for $\tfrac{1}{2} \le t \le 1$ (at $t = \tfrac{1}{2}$ the two formulas give the same value $F(z, 1) = G(z, 0)$), and $H$ is continuous.
   - (ii) Let $F, G : [0, 1] \times Z \to Y$ be continuous with $F(1, z) = G(0, z)$ for every point $z$ of $Z$. Then there is exactly one function $H : [0, 1] \times Z \to Y$ with $H(s, z) = F(2s, z)$ for $0 \le s \le \tfrac{1}{2}$ and $H(s, z) = G(2s - 1, z)$ for $\tfrac{1}{2} \le s \le 1$, and $H$ is continuous.
3. (Homotopy of maps) Let
   $$
   \begin{aligned}
   \mathcal{C} = \{&f \in \mathscr{P}(X \times Y) : \\
   &f \text{ is a continuous} \\
   &\text{function from } X \text{ to } Y\}
   \end{aligned}
   $$
   be the set of continuous functions from $X$ to $Y$. The relation on $\mathcal{C}$ given by "$f$ is homotopic to $g$" is an equivalence relation. In detail, for $f$, $g$, $h \in \mathcal{C}$:
   - (i) (Reflexivity) The function whose value at $(x, t)$ is $f(x)$ is a homotopy from $f$ to $f$.
   - (ii) (Symmetry) If $F$ is a homotopy from $f$ to $g$, then the function whose value at $(x, t)$ is $F(x, 1 - t)$ is a homotopy from $g$ to $f$.
   - (iii) (Transitivity) If $F$ is a homotopy from $f$ to $g$ and $G$ is a homotopy from $g$ to $h$, then the function $H$ of (2)(i) with $Z = X$ is a homotopy from $f$ to $h$.
4. (Path homotopy) Let
   $$
   \begin{aligned}
   \mathcal{A} = \{&\gamma \in \mathscr{P}([0, 1] \times X) : \\
   &\gamma \text{ is a path in } X\}
   \end{aligned}
   $$
   be the set of paths in $X$. The relation on $\mathcal{A}$ given by "$\gamma$ is path homotopic to $\delta$" is an equivalence relation. In detail, in the three functions of (3)(i), (ii), (iii) with $[0, 1]$ in place of $X$ and $X$ in place of $Y$, if the given $F$, $G$ are path homotopies then so are the three functions. That is, if $\gamma$ is a path from $x$ to $y$, the function whose value at $(s, t)$ is $\gamma(s)$ is a path homotopy from $\gamma$ to $\gamma$; for a path homotopy $F$ from $\gamma$ to $\delta$, the function whose value at $(s, t)$ is $F(s, 1 - t)$ is a path homotopy from $\delta$ to $\gamma$; and the function built as in (2)(i) from a path homotopy from $\gamma$ to $\delta$ and one from $\delta$ to $\varepsilon$ is a path homotopy from $\gamma$ to $\varepsilon$.
5. (Path classes are equivalence classes) If $\gamma \in \mathcal{A}$, the path class $[\gamma]$ is the equivalence class of $\gamma$ for the equivalence relation of (4). Hence:
   - (i) $\gamma \in [\gamma]$.
   - (ii) For $\gamma$, $\delta \in \mathcal{A}$, $[\gamma] = [\delta]$ exactly when $\gamma$ is path homotopic to $\delta$.
   - (iii) The set $\{[\gamma] : \gamma \in \mathcal{A}\}$ of all path classes is a partition of $\mathcal{A}$.
6. (Homotopy is compatible with composition) Let $f_0, f_1 : X \to Y$ and $g_0, g_1 : Y \to W$ be continuous, with $f_0$ homotopic to $f_1$ and $g_0$ homotopic to $g_1$. Then $g_0 \circ f_0$ is homotopic to $g_1 \circ f_1$.
:::

## 직관

호모토피를 영화로 보면 세 성질은 영화를 다루는 세 방법입니다. 반사성은 한 장면을 멈춰 둔 영화이고, 대칭성은 영화를 거꾸로 트는 것이며, 추이성은 두 영화를 이어 붙여 두 배의 빠르기로 트는 것입니다. 앞 영화의 마지막 장면이 뒤 영화의 첫 장면과 같으므로($F(z, 1) = G(z, 0)$) 이음매에서 끊김이 없습니다. (1)과 (2)는 이 "거꾸로 틀기"와 "이어 붙이기"가 연속성을 해치지 않는다는 것을 따로 떼어 진술한 것이고, 시각의 자리가 둘째 좌표이든((i)) 첫째 좌표이든((ii)) 같습니다.

경로 호모토피에서는 세 방법이 모두 연속 경로의 두 끝을 움직이지 않습니다. 멈춘 영화는 아무것도 움직이지 않고, 거꾸로 틀거나 이어 붙여도 각 장면은 원래 영화의 장면이기 때문입니다. 그래서 경로 호모토픽도 동치관계이고, 경로류는 연속 경로를 "서로 경로 호모토픽인 것끼리" 겹치지 않게 나눈 조각이 됩니다((5)).

(6)은 영화를 두 번 이어 붙이는 것입니다. 먼저 $g_0$을 $g_1$으로 바꾸는 동안 $f_0$은 그대로 두고, 그다음 $g_1$은 그대로 두고 $f_0$을 $f_1$로 바꿉니다. 두 단계가 각각 [[homotopy-of-maps]]의 (4)와 (3)이고, 추이성이 둘을 잇습니다.

## 증명

:::idea
시각을 바꾸는 함수 $t$에서 $1 - t$, $2t$, $2t - 1$로 가는 함수가 연속이라는 것과 곱공간의 닫힌 두 조각에서의 붙이기 보조정리로 (1), (2)를 얻는다. 동치관계의 세 조건은 이 두 도구로 만든 함수가 호모토피(경로 호모토피)임을 값으로 확인하면 된다.
:::

:::proof
아래에서 "곱으로 가는 함수 (4)의 (i)"처럼 쓴 것은 [[maps-into-a-product]]의 번호이고, "부분공간 연속 (2)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호, "순서 (4)의 (iii)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "호모토피 (2)"처럼 쓴 것은 [[homotopy-of-maps]]의 번호이다. 연속함수의 합성이 연속이라는 것은 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)이고, 식으로 정한 함수가 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)에 의한다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 값으로 보인다.

**준비 1: 시각을 바꾸는 세 함수.** $h_0 = \tfrac{1}{2}$로 두면 순서 (5)의 (ii)와 (8)에 의해 $0 < h_0 < 1$이다.

- $r : [0, 1] \to [0, 1]$, $r(t) = 1 - t$. [[continuous-map]]의 (1)에 의해 항등함수 $[0, 1] \to [0, 1]$은 $[0, 1]$의 연속 경로이므로, [[continuous-path]]의 (2)에 의해 그것을 거꾸로 가는 연속 경로인 $r$은 연속이다.
- $u : [0, h_0] \to [0, 1]$, $u(t) = 2t$와 $v : [h_0, 1] \to [0, 1]$, $v(t) = 2t - 1$. $0 \le t \le h_0$이면 순서 (4)의 (iii)에 의해 $0 \le 2t \le 2h_0 = 1$이고, $h_0 \le t \le 1$이면 같은 방식으로 $1 \le 2t \le 2$이므로 순서 (2)의 (ii)에 의해 $0 \le 2t - 1 \le 1$이다. [[real-number-arithmetic]]의 (K7)에 의해 $2 \ne 0$이므로 [[homeomorphism-examples]]의 (1)에 의해 $2t$와 $2t - 1$로 정한 함수 $\mathbb{R} \to \mathbb{R}$는 연속이다. 부분공간 연속 (2)로 $[0, h_0]$와 $[h_0, 1]$에 제한하고 부분공간 연속 (3)의 (i)로 공역을 $[0, 1]$로 줄이면 $u$와 $v$는 연속이다.

**준비 2: 닫힌 두 조각.** [[open-and-closed-sets-of-reals]]의 (2)에 의해 $[0, h_0]$와 $[h_0, 1]$은 보통 거리에서 닫힌집합이고, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서 닫힌집합이며, [[subspace-topology]]의 (3)의 (i)에 의해 $[0, 1]$에서 닫힌집합이다. [[closed-set]]의 (1)에 의해 $Z$는 $Z$에서 닫혀 있으므로, [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $A = Z \times [0, h_0]$와 $B = Z \times [h_0, 1]$은 $Z \times [0, 1]$에서 닫혀 있다. $t \in [0, 1]$이면 순서 (1)의 (iii)에 의해 $t \le h_0$이거나 $h_0 < t$이므로 $[0, h_0] \cup [h_0, 1] = [0, 1]$이고, $t$가 둘 모두에 속하면 순서 (1)의 (ii)에 의해 $t = h_0$이다. [[product-topology|두 공간의 곱위상]]의 (1)의 (e)와 (a)에 의해 $A \cup B = Z \times [0, 1]$이고 $A \cap B = Z \times \{h_0\}$이다.

**(1).** (i) $Z \times [0, 1]$의 두 사영을 $\pi_Z$, $\pi_I$라 하면 곱으로 가는 함수 (1)의 (i)에 의해 연속이다. 곱으로 가는 함수 (4)의 (i)를 $g_1 = \pi_Z$, $g_2 = r \circ \pi_I$로 쓰면 $(z, t)$에서의 값이 $(z, 1 - t)$인 함수 $\rho : Z \times [0, 1] \to Z \times [0, 1]$은 연속이다. 진술의 함수는 $F \circ \rho$이므로 연속이다. (ii)는 같은 방식으로 $(s, z)$를 $(1 - s, z)$로 보내는 함수가 연속이므로 성립한다.

**(2).** (i) $A$와 $B$에는 $Z \times [0, 1]$의 부분공간 위상을 준다. 부분공간 연속 (2)에 의해 $\pi_Z$와 $\pi_I$의 $A$로의 제한은 연속이고, $\pi_I$를 $A$로 제한한 것의 값은 $[0, h_0]$에 속하므로 부분공간 연속 (3)의 (i)에 의해 공역을 $[0, h_0]$로 줄여도 연속이다. 곱으로 가는 함수 (4)의 (i)에 의해 $(z, t)$에서의 값이 $(z, 2t)$인 함수 $\alpha : A \to Z \times [0, 1]$은 연속이다. 같은 방식으로 $(z, t)$에서의 값이 $(z, 2t - 1)$인 함수 $\beta : B \to Z \times [0, 1]$은 연속이다. $g = F \circ \alpha : A \to Y$와 $k = G \circ \beta : B \to Y$는 연속이다.

$A \cap B$의 점은 $(z, h_0)$ 꼴이고, 그 점에서 $g(z, h_0) = F(z, 1)$, $k(z, h_0) = G(z, 0)$이며 가정에 의해 둘은 같다. [[pasting-lemma]]의 (1)에 의해 $H = g \cup k$는 $Z \times [0, 1]$에서 $Y$로의 함수이고 $H|_A = g$, $H|_B = k$이며, 이런 함수는 $g \cup k$ 하나뿐이다. 이것이 곧 진술의 식을 만족하는 함수이다. 준비 2에 의해 $A$와 $B$는 닫혀 있으므로 [[pasting-lemma]]의 (3)에 의해 $H$는 연속이다.

(ii) $\sigma : Z \times [0, 1] \to [0, 1] \times Z$와 $\sigma' : [0, 1] \times Z \to Z \times [0, 1]$을 두 인자를 맞바꾸는 함수라 하면 곱으로 가는 함수 (5)에 의해 둘은 연속이다. $F' = F \circ \sigma$와 $G' = G \circ \sigma$는 $Z \times [0, 1]$에서 $Y$로의 연속함수이고 $F'(z, 1) = F(1, z) = G(0, z) = G'(z, 0)$이다. (i)의 함수를 $H'$이라 하면 $H = H' \circ \sigma'$는 연속이고, $0 \le s \le h_0$이면 $H(s, z) = H'(z, s) = F'(z, 2s) = F(2s, z)$, $h_0 \le s \le 1$이면 $H(s, z) = G(2s - 1, z)$이다. 이 값을 갖는 함수가 하나뿐이라는 것은 값이 점마다 정해져 있기 때문이다.

**(3).** $\mathcal{C}$의 원소는 $X \times Y$의 부분집합이므로 [[power-set]]에 의해 $\mathscr{P}(X \times Y)$의 원소이고, 진술의 관계는 조건으로 정한 $\mathcal{C}$ 위의 [[relation|관계]]이다.

(i) 호모토피 (2)이다.

(ii) (1)의 (i)를 $Z = X$로 쓰면 $G(x, t) = F(x, 1 - t)$로 정한 $G$는 연속이다. [[real-number-arithmetic]]에 의해 $1 - 0 = 1$, $1 - 1 = 0$이므로 $G(x, 0) = F(x, 1) = g(x)$이고 $G(x, 1) = F(x, 0) = f(x)$이다.

(iii) $F(x, 1) = g(x) = G(x, 0)$이므로 (2)의 (i)의 $H$가 있고 연속이다. $0 \le h_0$이므로 $H(x, 0) = F(x, 0) = f(x)$이고, $h_0 \le 1$이므로 $H(x, 1) = G(x, 2 - 1) = G(x, 1) = h(x)$이다.

세 조건이 성립하므로 [[equivalence-relation]]에 의해 이 관계는 동치관계이다.

**(4).** $\gamma$, $\delta$, $\varepsilon \in \mathcal{A}$라 하자.

반사성: $\gamma$가 $x$에서 $y$로 가는 연속 경로이면 (3)의 (i)의 함수 $F(s, t) = \gamma(s)$는 호모토피이고 $F(0, t) = \gamma(0) = x$, $F(1, t) = y$이다.

대칭성: $\gamma$가 $\delta$와 경로 호모토픽이면 $\gamma(0) = \delta(0) = x$, $\gamma(1) = \delta(1) = y$이고 $\gamma$에서 $\delta$로의 경로 호모토피 $F$가 있다. (3)의 (ii)에 의해 $G(s, t) = F(s, 1 - t)$는 $\delta$에서 $\gamma$로의 호모토피이고, $1 - t \in [0, 1]$이므로 $G(0, t) = F(0, 1 - t) = x$, $G(1, t) = y$이다. 따라서 $\delta$는 $\gamma$와 경로 호모토픽이다.

추이성: $\gamma$가 $\delta$와, $\delta$가 $\varepsilon$과 경로 호모토픽이면 세 연속 경로는 같은 점 $x$에서 시작해 같은 점 $y$에서 끝나고, 경로 호모토피 $F$와 $G$가 있다. (3)의 (iii)에 의해 $H$는 $\gamma$에서 $\varepsilon$으로의 호모토피이다. $t \in [0, 1]$이면 $t \le h_0$일 때 $H(0, t) = F(0, 2t) = x$, $h_0 \le t$일 때 $H(0, t) = G(0, 2t - 1) = x$이고, 같은 방식으로 $H(1, t) = y$이다. 따라서 $\gamma$는 $\varepsilon$과 경로 호모토픽이다.

**(5).** [[continuous-path]]의 정의에 의해 연속 경로는 $[0, 1]$에서 $X$로의 함수, 곧 $[0, 1] \times X$의 부분집합이므로 $\mathcal{A} \subseteq \mathscr{P}([0, 1] \times X)$이다. [[path-homotopy]]의 정의에 의해 $[\gamma]$는 $\mathcal{A}$의 원소 $\delta$ 가운데 $\delta$가 $\gamma$와 경로 호모토픽인 것 전체이고, 이것은 [[equivalence-class]]의 $[\gamma] = \{\delta \in \mathcal{A} : \delta \text{가 } \gamma \text{와 경로 호모토픽}\}$과 같은 집합이다. (i)은 (4)의 반사성이고, (ii)는 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]], (iii)은 [[equivalence-classes-form-a-partition|동치류 전체는 분할을 이룬다]]이다.

**(6).** 호모토피 (4)를 $g_0$에서 $g_1$로의 호모토피와 $k = f_0$에 쓰면 $g_0 \circ f_0$은 $g_1 \circ f_0$과 호모토픽이다. 호모토피 (3)을 $f_0$에서 $f_1$로의 호모토피와 $h = g_1$에 쓰면 $g_1 \circ f_0$은 $g_1 \circ f_1$과 호모토픽이다. (3)의 (iii)에 의해 $g_0 \circ f_0$은 $g_1 \circ f_1$과 호모토픽이다.
:::

## 예시와 반례

:::example[세 연속 경로의 추이성]
$\mathbb{R}$에서 $0$에서 $1$로 가는 세 연속 경로 $\gamma(s) = s$, $\delta(s) = s^2$, $\varepsilon(s) = s^3$을 보자. [[path-homotopy]]의 (2)에 의해 $F(s, t) = (1 - t)s + ts^2$은 $\gamma$에서 $\delta$로의, $G(s, t) = (1 - t)s^2 + ts^3$은 $\delta$에서 $\varepsilon$으로의 경로 호모토피이다. (3)의 (iii)의 $H$는 $0 \le t \le \tfrac{1}{2}$에서 $(1 - 2t)s + 2t s^2$, $\tfrac{1}{2} \le t \le 1$에서 $(2 - 2t)s^2 + (2t - 1)s^3$이고, $t = \tfrac{1}{2}$에서 두 식은 모두 $s^2$이다. 처음 반 동안 $s$를 $s^2$으로, 나머지 반 동안 $s^2$을 $s^3$으로 바꾼다. 따라서 $[\gamma] = [\delta] = [\varepsilon]$이다.
:::

:::example[이산공간의 경로류]
$X$에 이산위상을 주면 [[totally-disconnected-space]]의 (3)에 의해 $X$는 완전 비연결이다. $\gamma$가 $X$의 연속 경로이면 [[continuous-path]]의 (6)에 의해 그 상은 연결 부분집합이므로, [[totally-disconnected-space]]의 (1)의 (b)에 의해 모든 $s$에서 $\gamma(s) = \gamma(0)$, 곧 $\gamma$는 상수 연속 경로이다. 또 $\gamma$가 $\delta$와 경로 호모토픽이면 $\gamma$는 $[0, 1]$에서 $X$로의 함수로서 $\delta$와 호모토픽이므로 [[homotopy-of-maps]]의 (8)에 의해 $\gamma = \delta$이다. 따라서 각 경로류는 원소가 하나인 집합 $\{\gamma\}$이고, (5)의 (iii)의 분할은 $\mathcal{A}$를 한 원소씩으로 나눈 것이다.
:::

:::counterexample[호모토피의 동치류와 경로류는 다르다]
(4)의 관계는 시작점과 끝점이 같은 연속 경로끼리만 성립한다. $\mathbb{R}$에서 $0$의 상수 연속 경로 $\gamma$와 $1$의 상수 연속 경로 $\delta$는 (3)의 뜻으로는 호모토픽이지만([[straight-line-homotopy|직선 호모토피]]의 (2)), (4)의 뜻으로는 경로 호모토픽이 아니다. 그래서 (3)의 동치류와 (4)의 동치류는 다르다. $\mathbb{R}$에서 (3)의 뜻으로는 $[0, 1]$에서 $\mathbb{R}$로의 연속함수가 모두 한 동치류에 들고, (4)의 뜻으로는 [[path-homotopy]]의 (6)에 의해 시작점이 다르거나 끝점이 다른 두 연속 경로는 다른 경로류에 든다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $F(z, 1) = G(z, 0)$이라는 가정을 빼면 무엇이 잘못되는가?]
$t = \tfrac{1}{2}$에서 두 식이 $F(z, 1)$과 $G(z, 0)$이라는 다른 값을 줄 수 있어 진술의 두 식을 함께 만족하는 함수가 없다. 예컨대 $Z = \{p\}$, $Y = \mathbb{R}$이고 $F$, $G$가 값이 각각 $0$, $1$인 상수함수이면 $t = \tfrac{1}{2}$에서 값이 $0$이어야 하고 $1$이어야 한다.
:::

:::check[$f_0$이 $f_1$과 호모토픽이고 $g : Y \to W$가 연속일 때 (6)으로부터 무엇을 얻는가?]
$g_0 = g_1 = g$로 두면 (3)의 (i)에 의해 $g$는 $g$와 호모토픽이므로 (6)에 의해 $g \circ f_0$은 $g \circ f_1$과 호모토픽이다. 이것은 [[homotopy-of-maps]]의 (3)이 직접 주는 것과 같다.
:::
