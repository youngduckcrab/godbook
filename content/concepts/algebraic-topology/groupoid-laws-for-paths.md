---
title: 경로류의 곱과 군양 법칙
title_en: Products of Path Classes and the Groupoid Laws
aliases: [경로류의 곱, 군양 법칙, 경로의 곱의 법칙, product of path classes, groupoid laws, groupoid properties of paths]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 끝점이 맞는 두 연속 경로를 이은 것의 경로류는 두 경로류에만 따르므로 경로류의 곱 [γ][δ] = [γ∗δ] 가 정의되고, 이 곱은 결합 법칙을 만족하며, 상수 연속 경로의 경로류가 양쪽 항등원 구실을, [γ⁻] 가 [γ] 의 양쪽 역원 구실을 한다는 정리. 연속함수와 합성하면 곱이 지켜진다는 것도 진술한다.
requires: [set, subset, power-set, function, function-composition, real-number-arithmetic, order-properties-of-reals, interval, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, homeomorphism-examples, product-topology, continuous-path, homotopy-of-maps, path-homotopy, homotopy-is-an-equivalence-relation, reparametrization-of-paths]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, 경로류의 곱의 Proposition 과 그 증명 (content/homotopy.tex:74–87), 상수 경로 e_x (88), Theorem concatenation-homotopy 와 그 증명 (90–145), φ₁, φ₂, φ₃ 의 그림 (113–131); The fundamental group 소절의 유도 준동형 Theorem 과 그 증명 (245–274)"
    checked: original
    note: "(2)는 출처 Proposition(homotopy.tex:74–80: [γ] ⋆ [γ'] = [γ ⋆ γ'] 이 잘 정의된다)과 같고, (1)의 함수 H 는 출처 증명(81–87)의 H(s, t) = F(2s, t) (s ≤ 1/2), G(2s − 1, t) (s ≥ 1/2) 와 같다. 출처는 류의 곱을 ⋆ 로 쓰고, 이 항목은 [γ][δ] 로 쓴다. 출처는 상수 경로를 e_x 로 쓰고(88), 이 항목은 기호 없이 'x 의 상수 연속 경로'라 쓴다. (3), (4), (5)는 출처 Theorem concatenation-homotopy(90–98)의 (i), (ii), (iii)과 같다. (4)의 φ₁, φ₂ 와 (3)의 φ₃ 은 출처 그림(113–131)이 그래프로만 주는 함수이다. 그림은 2 × 2 칸에 φ₁ 을 (0, 0)–(1, 2)–(2, 2), φ₂ 를 (0, 0)–(1, 0)–(2, 2), φ₃ 을 (0, 0)–(1, 0.5)–(1.5, 1)–(2, 2) 의 꺾은선으로 그리고, 좌표를 1/2 배 하면 이 항목의 식과 같다. 출처는 γ ⋆ e_y = γ∘φ₁(108–110), e_x ⋆ γ = γ∘φ₂, γ ⋆ (γ' ⋆ γ'') = ((γ ⋆ γ') ⋆ γ'')∘φ₃(112)이라 적는다. (5)는 증명의 길이 출처와 다르다. 출처는 γ_t ⋆ γ_t⁻ 꼴의 함수 G 로 상수 경로에서 γ ⋆ γ⁻ 로의 경로 호모토피를 직접 만들고(133–144), 이 항목은 γ ⋆ γ⁻ 를 매개변수 바꾸기 γ∘(i ∗ i⁻) 로 보아 '연속 경로의 매개변수 바꾸기' 항목의 (4)를 쓴다. 그 (4)가 주는 경로 호모토피 (s, t) ↦ γ((1 − t)(i ∗ i⁻)(s)) 는 출처의 G 에서 t 를 1 − t 로 바꾼 함수와 같다. 출처 133줄은 γ_t 를 정의하는 식을 'γ(s) = γ(ts)' 로 적는데, 뒤의 식 G(s, 0) = (γ_0 ⋆ γ_0⁻)(s) = γ(0) 과 맞는 것은 γ_t(s) = γ(ts) 이다. 출처는 (iii)의 둘째 식을 'analogous argument' 로 넘기고(144), 이 항목은 첫째 식을 γ⁻ 에 써서 얻는다. (6)의 (i)과 (ii)의 첫 식은 출처가 기본군의 유도 준동형을 다루는 Theorem(245–252)의 증명(253–274)에서 쓰는 두 사실, 곧 f∘F 가 f∘γ 에서 f∘γ' 로의 호모토피라는 것(254줄)과 f∘(γ ⋆ γ') = (f∘γ) ⋆ (f∘γ')(258줄)와 같다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 1.1 뒤의 상수 경로·역경로·곱 경로의 정의 (cc.tex:180–196, p. 1), 경로의 곱의 네 규칙과 그림 증명 (cc.tex:219–305, pp. 1–2), 경로류의 집합 π(X)(x₀, x₁) 과 류의 곱의 규칙 (cc.tex:310–328, p. 2), 함자성 문단 (cc.tex:330–345, p. 3)"
    checked: original
    note: "출처는 상수 경로를 x₀, 역경로를 ū(s) = u(1 − s), 곱 경로를 (u · v)(s) = u(2s) (s ≤ 1/2), v(2s − 1) (s ≥ 1/2) 로 쓴다(cc.tex:180–196). 곱 경로의 식은 '이은 연속 경로' 와 같다. 출처의 네 규칙(219–225) x₀ · u ≃ u ≃ u · x₁, u · ū ≃ x₀ 와 ū · u ≃ x₁, (u · v) · w ≃ u · (v · w), u₀ ≃ u₁ 이고 v₀ ≃ v₁ 이면 u₀ · v₀ ≃ u₁ · v₁ 은 이 항목의 (4), (5), (3), (1)이다. 출처는 처음 세 규칙을 그림과 말로(227–286), 넷째 규칙을 그림으로(289–305) 보인다. 둘째 그림의 아래 변 오른쪽 이름표는 u(1 − 2s) 로 적혀 있고(245줄), 그 자리의 값인 ū(2s − 1) 은 u(2 − 2s) 이다. 둘째 규칙의 호모토피에 대한 출처의 말(274–279: u 를 따라 나갔다가 1/2(1 − t) ≤ s ≤ 1/2(1 + t) 동안 멈춰 있다가 u 를 따라 돌아온다)은 (5)의 경로 호모토피를 시각마다 그린 것과 같은 꼴이다. 출처는 π(X)(x₀, x₁) 을 x₀ 에서 x₁ 로 가는 경로류 전체로 쓰고, 넷째 규칙이 류의 곱 [u] · [v] = [u · v] 를 준다고 적으며, 나머지 세 규칙을 류의 규칙(neutral elements, inverse elements, associativity)으로 옮긴다(310–328). (6)의 (i)은 출처가 경로 호모토픽인 경로의 상이 경로 호모토픽이라고 적는 것(homotopic paths have homotopic images, 333줄)과, (6)의 (ii)는 출처가 π(f)([u] · [v]) = π(f)([u]) · π(f)([v]) 라고 적는 것(343–345)과 같다. 출처는 이 구조를 fundamental groupoid 라 부르고, 이 항목은 군양(groupoid)을 정의하지 않고 법칙만 진술한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 매개변수 바꾸기는 [[reparametrization-of-paths]]의 것이다. 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 닫힌구간 $[0, 1]$([[interval]])에는 보통 위상의 $\mathbb{R}$의 부분공간 위상을 준다. 아래에서 $X$, $Y$는 위상공간이고, $i : [0, 1] \to [0, 1]$는 항등함수이다.

1. (경로 호모토피와 잇기) $\gamma$, $\gamma'$이 $x$에서 $y$로 가는 $X$의 연속 경로이고 $\delta$, $\delta'$이 $y$에서 $z$로 가는 $X$의 연속 경로라 하자. $F$가 $\gamma$에서 $\gamma'$으로의 경로 호모토피이고 $G$가 $\delta$에서 $\delta'$으로의 경로 호모토피이면, $0 \le s \le \tfrac{1}{2}$이면 $H(s, t) = F(2s, t)$이고 $\tfrac{1}{2} \le s \le 1$이면 $H(s, t) = G(2s - 1, t)$인 함수 $H : [0, 1] \times [0, 1] \to X$가 있고 하나뿐이며, $H$는 $\gamma \ast \delta$에서 $\gamma' \ast \delta'$으로의 경로 호모토피이다. 따라서 $\gamma$가 $\gamma'$과, $\delta$가 $\delta'$과 경로 호모토픽이면 $\gamma \ast \delta$는 $\gamma' \ast \delta'$과 경로 호모토픽이다.
2. (경로류의 곱) $\gamma$가 $x$에서 $y$로 가고 $\delta$가 $y$에서 $z$로 가는 $X$의 연속 경로라 하자. 두 경로류 $[\gamma]$와 $[\delta]$의 **곱** $[\gamma][\delta]$를
   $$
   \begin{aligned}
   &[\gamma][\delta] \\
   &= \{\varepsilon \in \mathscr{P}([0, 1] \times X) : \\
   &\quad \varepsilon \text{는 } X \text{의 연속 경로이고,} \\
   &\quad \gamma' \in [\gamma] \text{와 } \delta' \in [\delta] \text{가 있어} \\
   &\quad \varepsilon \text{는 } \gamma' \ast \delta' \text{과} \\
   &\quad \text{경로 호모토픽}\}
   \end{aligned}
   $$
   로 정의한다. [[path-homotopy]]의 (6)에 의해 $\gamma' \in [\gamma]$의 끝점과 $\delta' \in [\delta]$의 시작점은 모두 $y$이므로 $\gamma' \ast \delta'$은 정의된다. 그러면 다음이 성립한다.
   - (i) $[\gamma][\delta] = [\gamma \ast \delta]$이고, 이것은 $x$에서 $z$로 가는 연속 경로의 경로류이다.
   - (ii) 정의가 두 집합 $[\gamma]$, $[\delta]$만으로 되어 있으므로, $[\gamma'] = [\gamma]$이고 $[\delta'] = [\delta]$이면 $[\gamma'][\delta'] = [\gamma][\delta]$이다. 특히 $\gamma' \in [\gamma]$이고 $\delta' \in [\delta]$이면 $[\gamma' \ast \delta'] = [\gamma \ast \delta]$이다.

   $\gamma(1) \ne \delta(0)$이면 $[\gamma][\delta]$는 정의하지 않는다.
3. (결합 법칙) 함수 $\varphi_3 : [0, 1] \to [0, 1]$를
   $$
   \varphi_3(s) =
   \begin{cases}
   s/2, & s \le \tfrac{1}{2}, \\
   s - \tfrac{1}{4}, & \tfrac{1}{2} \le s \le \tfrac{3}{4}, \\
   2s - 1, & s \ge \tfrac{3}{4}
   \end{cases}
   $$
   로 정하면($s = \tfrac{1}{2}$, $s = \tfrac{3}{4}$에서 이웃한 두 식의 값은 $\tfrac{1}{4}$, $\tfrac{1}{2}$로 같다), $\varphi_3$은 연속이고 $\varphi_3(0) = 0$, $\varphi_3(1) = 1$이다. $\gamma$가 $x$에서 $y$로, $\delta$가 $y$에서 $z$로, $\varepsilon$이 $z$에서 $w$로 가는 $X$의 연속 경로이면
   $$
   \gamma \ast (\delta \ast \varepsilon) = \bigl((\gamma \ast \delta) \ast \varepsilon\bigr) \circ \varphi_3
   $$
   이다. 따라서 $\gamma \ast (\delta \ast \varepsilon)$은 $(\gamma \ast \delta) \ast \varepsilon$과 경로 호모토픽이고
   $$
   [\gamma]\bigl([\delta][\varepsilon]\bigr) = \bigl([\gamma][\delta]\bigr)[\varepsilon]
   $$
   이다. 두 쪽의 곱이 정의되는 것은 둘 다 정확히 $\gamma(1) = \delta(0)$이고 $\delta(1) = \varepsilon(0)$일 때이다.
4. (항등원) 함수 $\varphi_1, \varphi_2 : [0, 1] \to [0, 1]$를
   $$
   \begin{aligned}
   \varphi_1(s) &= \begin{cases} 2s & (s \le \tfrac{1}{2}), \\ 1 & (s \ge \tfrac{1}{2}), \end{cases} \\
   \varphi_2(s) &= \begin{cases} 0 & (s \le \tfrac{1}{2}), \\ 2s - 1 & (s \ge \tfrac{1}{2}) \end{cases}
   \end{aligned}
   $$
   로 정하면 둘은 연속이고 $0$에서 $0$, $1$에서 $1$의 값을 갖는다. $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로이고, $\delta$가 $y$의 상수 연속 경로, $\varepsilon$이 $x$의 상수 연속 경로이면 $\gamma \ast \delta = \gamma \circ \varphi_1$이고 $\varepsilon \ast \gamma = \gamma \circ \varphi_2$이다. 따라서 두 연속 경로는 모두 $\gamma$와 경로 호모토픽이고
   $$
   [\gamma][\delta] = [\gamma] = [\varepsilon][\gamma]
   $$
   이다.
5. (역원) $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로라 하자.
   - (i) $i \ast i^-$는 $s \le \tfrac{1}{2}$에서 $2s$, $s \ge \tfrac{1}{2}$에서 $2 - 2s$의 값을 갖는 $0$에서 $0$으로 가는 $[0, 1]$의 연속 경로이고, $\gamma \ast \gamma^- = \gamma \circ (i \ast i^-)$이다.
   - (ii) $\gamma \ast \gamma^-$는 $x$의 상수 연속 경로와, $\gamma^- \ast \gamma$는 $y$의 상수 연속 경로와 경로 호모토픽이다. 따라서 $[\gamma][\gamma^-]$는 $x$의 상수 연속 경로의 경로류이고 $[\gamma^-][\gamma]$는 $y$의 상수 연속 경로의 경로류이다.
   - (iii) $\gamma' \in [\gamma]$이면 $(\gamma')^- \in [\gamma^-]$이다. 곧 $[\gamma^-]$는 $[\gamma]$만으로 정해진다.
6. (연속함수와의 합성) $f : X \to Y$가 연속이라 하자.
   - (i) $\gamma' \in [\gamma]$이면 $f \circ \gamma' \in [f \circ \gamma]$이다. 곧 $[f \circ \gamma]$는 $[\gamma]$만으로 정해진다.
   - (ii) $\gamma$가 $x$에서 $y$로, $\delta$가 $y$에서 $z$로 가는 $X$의 연속 경로이면 $f \circ (\gamma \ast \delta) = (f \circ \gamma) \ast (f \circ \delta)$이고 $[f \circ \gamma][f \circ \delta] = [f \circ (\gamma \ast \delta)]$이다.
   - (iii) $[f \circ \gamma^-] = [(f \circ \gamma)^-]$이고, $x$의 상수 연속 경로와 $f$의 합성은 $f(x)$의 상수 연속 경로이다.

:::

:::english
Paths (continuous paths), constant paths, the reverse path $\gamma^-$ and the concatenation $\gamma \ast \delta$ are as in the entry on paths in a topological space, path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies, and reparametrizations as in the entry on reparametrization of paths. The power set $\mathscr{P}$ is as in the entry on power sets. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$. Below, $X$ and $Y$ are topological spaces and $i : [0, 1] \to [0, 1]$ is the identity function.

1. (Path homotopies and concatenation) Let $\gamma$, $\gamma'$ be paths in $X$ from $x$ to $y$ and $\delta$, $\delta'$ paths in $X$ from $y$ to $z$. If $F$ is a path homotopy from $\gamma$ to $\gamma'$ and $G$ a path homotopy from $\delta$ to $\delta'$, then there is exactly one function $H : [0, 1] \times [0, 1] \to X$ with $H(s, t) = F(2s, t)$ for $0 \le s \le \tfrac{1}{2}$ and $H(s, t) = G(2s - 1, t)$ for $\tfrac{1}{2} \le s \le 1$, and $H$ is a path homotopy from $\gamma \ast \delta$ to $\gamma' \ast \delta'$. Hence if $\gamma$ is path homotopic to $\gamma'$ and $\delta$ to $\delta'$, then $\gamma \ast \delta$ is path homotopic to $\gamma' \ast \delta'$.
2. (Product of path classes) Let $\gamma$ be a path in $X$ from $x$ to $y$ and $\delta$ one from $y$ to $z$. The **product** $[\gamma][\delta]$ of the path classes $[\gamma]$ and $[\delta]$ is defined by
   $$
   \begin{aligned}
   &[\gamma][\delta] \\
   &= \{\varepsilon \in \mathscr{P}([0, 1] \times X) : \\
   &\quad \varepsilon \text{ is a path in } X \text{ and} \\
   &\quad \text{there are } \gamma' \in [\gamma],\ \delta' \in [\delta] \\
   &\quad \text{with } \varepsilon \text{ path homotopic} \\
   &\quad \text{to } \gamma' \ast \delta'\}.
   \end{aligned}
   $$
   By (6) of the entry on path homotopies, every $\gamma' \in [\gamma]$ ends at $y$ and every $\delta' \in [\delta]$ starts at $y$, so $\gamma' \ast \delta'$ is defined. Then the following hold.
   - (i) $[\gamma][\delta] = [\gamma \ast \delta]$, the path class of a path from $x$ to $z$.
   - (ii) Since the definition uses only the two sets $[\gamma]$, $[\delta]$, if $[\gamma'] = [\gamma]$ and $[\delta'] = [\delta]$ then $[\gamma'][\delta'] = [\gamma][\delta]$. In particular, if $\gamma' \in [\gamma]$ and $\delta' \in [\delta]$ then $[\gamma' \ast \delta'] = [\gamma \ast \delta]$.

   If $\gamma(1) \ne \delta(0)$, the product $[\gamma][\delta]$ is not defined.
3. (Associativity) Define $\varphi_3 : [0, 1] \to [0, 1]$ by
   $$
   \varphi_3(s) =
   \begin{cases}
   s/2, & s \le \tfrac{1}{2}, \\
   s - \tfrac{1}{4}, & \tfrac{1}{2} \le s \le \tfrac{3}{4}, \\
   2s - 1, & s \ge \tfrac{3}{4}
   \end{cases}
   $$
   (at $s = \tfrac{1}{2}$ and $s = \tfrac{3}{4}$ the two neighbouring formulas agree, with values $\tfrac{1}{4}$ and $\tfrac{1}{2}$). Then $\varphi_3$ is continuous, $\varphi_3(0) = 0$ and $\varphi_3(1) = 1$. If $\gamma$, $\delta$, $\varepsilon$ are paths in $X$ from $x$ to $y$, from $y$ to $z$ and from $z$ to $w$, then
   $$
   \gamma \ast (\delta \ast \varepsilon) = \bigl((\gamma \ast \delta) \ast \varepsilon\bigr) \circ \varphi_3.
   $$
   Hence $\gamma \ast (\delta \ast \varepsilon)$ is path homotopic to $(\gamma \ast \delta) \ast \varepsilon$ and
   $$
   [\gamma]\bigl([\delta][\varepsilon]\bigr) = \bigl([\gamma][\delta]\bigr)[\varepsilon].
   $$
   Each side is defined exactly when $\gamma(1) = \delta(0)$ and $\delta(1) = \varepsilon(0)$.
4. (Identities) Define $\varphi_1, \varphi_2 : [0, 1] \to [0, 1]$ by
   $$
   \begin{aligned}
   \varphi_1(s) &= \begin{cases} 2s & (s \le \tfrac{1}{2}), \\ 1 & (s \ge \tfrac{1}{2}), \end{cases} \\
   \varphi_2(s) &= \begin{cases} 0 & (s \le \tfrac{1}{2}), \\ 2s - 1 & (s \ge \tfrac{1}{2}) \end{cases}.
   \end{aligned}
   $$
   Both are continuous, with value $0$ at $0$ and $1$ at $1$. If $\gamma$ is a path in $X$ from $x$ to $y$, $\delta$ is the constant path at $y$ and $\varepsilon$ the constant path at $x$, then $\gamma \ast \delta = \gamma \circ \varphi_1$ and $\varepsilon \ast \gamma = \gamma \circ \varphi_2$. Hence both are path homotopic to $\gamma$, and
   $$
   [\gamma][\delta] = [\gamma] = [\varepsilon][\gamma].
   $$
5. (Inverses) Let $\gamma$ be a path in $X$ from $x$ to $y$.
   - (i) $i \ast i^-$ is the path in $[0, 1]$ from $0$ to $0$ with value $2s$ for $s \le \tfrac{1}{2}$ and $2 - 2s$ for $s \ge \tfrac{1}{2}$, and $\gamma \ast \gamma^- = \gamma \circ (i \ast i^-)$.
   - (ii) $\gamma \ast \gamma^-$ is path homotopic to the constant path at $x$, and $\gamma^- \ast \gamma$ to the constant path at $y$. Hence $[\gamma][\gamma^-]$ is the path class of the constant path at $x$ and $[\gamma^-][\gamma]$ that of the constant path at $y$.
   - (iii) If $\gamma' \in [\gamma]$ then $(\gamma')^- \in [\gamma^-]$; that is, $[\gamma^-]$ is determined by $[\gamma]$ alone.
6. (Composition with a continuous function) Let $f : X \to Y$ be continuous.
   - (i) If $\gamma' \in [\gamma]$ then $f \circ \gamma' \in [f \circ \gamma]$; that is, $[f \circ \gamma]$ is determined by $[\gamma]$ alone.
   - (ii) If $\gamma$ is a path in $X$ from $x$ to $y$ and $\delta$ one from $y$ to $z$, then $f \circ (\gamma \ast \delta) = (f \circ \gamma) \ast (f \circ \delta)$ and $[f \circ \gamma][f \circ \delta] = [f \circ (\gamma \ast \delta)]$.
   - (iii) $[f \circ \gamma^-] = [(f \circ \gamma)^-]$, and the composite of $f$ with the constant path at $x$ is the constant path at $f(x)$.

:::

## 직관

연속 경로를 이으면 앞의 것을 두 배로 빠르게 지나고 이어서 뒤의 것을 두 배로 빠르게 지납니다. $(\gamma \ast \delta) \ast \varepsilon$은 $\gamma$와 $\delta$를 네 배, $\varepsilon$을 두 배로 지나고, $\gamma \ast (\delta \ast \varepsilon)$은 $\gamma$를 두 배, 나머지를 네 배로 지나서 두 함수가 다를 수 있습니다. 예컨대 $\mathbb{R}$에서 $\gamma(s) = s$, $\delta(s) = 1 + s$, $\varepsilon(s) = 2 + s$이면 $s = \tfrac{1}{4}$에서 앞의 것은 $\gamma(1) = 1$, 뒤의 것은 $\gamma(\tfrac{1}{2}) = \tfrac{1}{2}$입니다. 그러나 둘은 같은 길을 같은 차례로 지나고 빠르기만 다릅니다. 빠르기의 차이는 매개변수 바꾸기이고, [[reparametrization-of-paths|매개변수 바꾸기]]에 의해 경로 호모토피로 지워집니다. 그래서 경로류로 옮기면 결합 법칙이 성립합니다.

항등원과 역원도 같은 생각입니다. $y$의 상수 연속 경로를 $\delta$라 하면 $\gamma \ast \delta$는 $\gamma$를 두 배로 지나고 남은 절반의 시간을 $y$에 멈춰 있는 것이어서 $\gamma$의 매개변수를 $\varphi_1$로 바꾼 것입니다. $\gamma \ast \gamma^-$는 $\gamma$를 따라 갔다가 같은 길로 돌아오는 것이어서, 시각을 $0$에서 $1$로 갔다가 $0$으로 돌아오게 바꾼 매개변수 $i \ast i^-$로 적힙니다. 그 매개변수를 제자리에 머무는 매개변수로 줄이면 "점점 덜 멀리 갔다가 돌아오는" 연속 경로들을 지나 $x$에 머무는 상수 연속 경로에 닿습니다. 여기서 $\gamma \ast \gamma^-$의 반환점은 $\gamma$의 끝점 $y$이지만 경로류는 $x$의 상수 연속 경로의 것입니다. 반대 차례 $\gamma^- \ast \gamma$는 $y$에서 출발해 $y$로 돌아오므로 $y$의 상수 연속 경로와 경로 호모토픽이고, $x \ne y$이면 두 경로류는 끝점이 달라 서로 다릅니다.

이 법칙들은 경로류의 곱이 "끝점이 맞을 때만 정의되는 군"처럼 움직인다는 것을 말합니다. 시작점과 끝점이 모두 한 점 $x_0$인 연속 경로의 경로류만 모으면 곱이 늘 정의되고, 그 곱은 결합 법칙을 만족하며 항등원과 역원을 갖습니다.

## 증명

:::idea
(1)은 두 경로 호모토피를 $s = \tfrac{1}{2}$에서 붙인 것이다. 결합·항등·역은 모두 "한쪽이 다른 쪽의 매개변수를 바꾼 것"이라는 등식으로 바꾸고, 그 등식은 매개변수 자체를 $[0, 1]$의 연속 경로를 이은 것으로 적어 [[continuous-path]]의 (4)로 얻는다. 그러면 연속성은 이은 연속 경로가 연속이라는 것에서 오고, 경로 호모토픽은 [[reparametrization-of-paths|매개변수 바꾸기]]에서 온다.
:::

:::proof
아래에서 "경로 (4)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "경로 호모토피 (6)"은 [[path-homotopy]]의, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "매개변수 (3)"은 [[reparametrization-of-paths]]의 번호이다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 정의역이 같고 모든 점에서 값이 같다는 것으로 보인다. [[real-number-arithmetic]]과 [[order-properties-of-reals]]에 의해 $0 < \tfrac{1}{4} < \tfrac{1}{2} < \tfrac{3}{4} < 1$이다.

**준비: 일차식으로 정한 $[0, 1]$의 연속 경로.** 실수 $m \ne 0$, $k$에 대하여 $v$를 $mv + k$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 [[homeomorphism-examples]]의 (1)에 의해 연속이다. 모든 $v \in [0, 1]$에서 $mv + k \in [0, 1]$이면, [[subspace-and-continuity]]의 (2)로 $[0, 1]$에 제한하고 (3)의 (i)로 공역을 $[0, 1]$로 줄여, $v$를 $mv + k$로 보내는 $[0, 1]$의 연속 경로를 얻는다. 아래의 $\alpha(v) = v/4$, $\beta(v) = (v + 1)/4$, $\lambda(v) = (v + 1)/2$는 이렇게 얻는 $[0, 1]$의 연속 경로이다. $0 \le v \le 1$이면 $0 \le v/4 \le \tfrac{1}{4}$, $\tfrac{1}{4} \le (v + 1)/4 \le \tfrac{1}{2}$, $\tfrac{1}{2} \le (v + 1)/2 \le 1$이기 때문이다. $i$는 [[continuous-map]]의 (1)에 의해 연속이고, $0$과 $1$의 상수 연속 경로 $c_0$, $c_1 : [0, 1] \to [0, 1]$은 경로 (1)에 의해 연속이다. 이 증명 안에서는 $[0, 1]$의 상수 연속 경로를 이렇게 $c_0$, $c_1$로 쓴다.

**(1).** 경로 호모토피의 정의에 의해 모든 $t$에서 $F(1, t) = y = G(0, t)$이다. 동치 (2)의 (ii)를 $Z = [0, 1]$로 쓰면 진술의 $H$가 있고 하나뿐이며 연속이다. $H(s, 0)$은 $s \le \tfrac{1}{2}$이면 $F(2s, 0) = \gamma(2s)$, $s \ge \tfrac{1}{2}$이면 $G(2s - 1, 0) = \delta(2s - 1)$이므로 경로 (3)의 식에 의해 $H(s, 0) = (\gamma \ast \delta)(s)$이다. 같은 방식으로 $H(s, 1) = (\gamma' \ast \delta')(s)$이다. $0 \le \tfrac{1}{2}$이므로 $H(0, t) = F(0, t) = x$이고, $\tfrac{1}{2} \le 1$이므로 $H(1, t) = G(1, t) = z$이다. 경로 (3)에 의해 $\gamma \ast \delta$와 $\gamma' \ast \delta'$은 $x$에서 $z$로 가는 연속 경로이므로 $H$는 $\gamma \ast \delta$에서 $\gamma' \ast \delta'$으로의 경로 호모토피이다.

**(2).** $[\gamma][\delta]$는 $X$의 연속 경로 전체의 집합의 부분집합을 조건으로 정한 것이므로 [[power-set]]에 의해 집합이다.

(i) $\varepsilon \in [\gamma \ast \delta]$이면 $\varepsilon$은 $\gamma \ast \delta$와 경로 호모토픽이고, 동치 (5)의 (i)에 의해 $\gamma \in [\gamma]$, $\delta \in [\delta]$이므로 $\varepsilon \in [\gamma][\delta]$이다. 거꾸로 $\varepsilon \in [\gamma][\delta]$이면 $\gamma' \in [\gamma]$와 $\delta' \in [\delta]$가 있어 $\varepsilon$은 $\gamma' \ast \delta'$과 경로 호모토픽이다. $\gamma'$은 $\gamma$와, $\delta'$은 $\delta$와 경로 호모토픽이고, 경로 호모토피 (6)에 의해 $\gamma'$은 $x$에서 $y$로, $\delta'$은 $y$에서 $z$로 간다. (1)을 $\gamma'$, $\gamma$, $\delta'$, $\delta$로 쓰면 $\gamma' \ast \delta'$은 $\gamma \ast \delta$와 경로 호모토픽이다. 동치 (4)의 추이성에 의해 $\varepsilon$은 $\gamma \ast \delta$와 경로 호모토픽이므로 $\varepsilon \in [\gamma \ast \delta]$이다. 경로 (3)에 의해 $\gamma \ast \delta$는 $x$에서 $z$로 간다.

(ii) 앞 문장은 정의에서 바로 나온다. 동치 (5)의 (ii)에 의해 $\gamma' \in [\gamma]$이면 $[\gamma'] = [\gamma]$이고 $\delta' \in [\delta]$이면 $[\delta'] = [\delta]$이므로, (i)에 의해 $[\gamma' \ast \delta'] = [\gamma'][\delta'] = [\gamma][\delta] = [\gamma \ast \delta]$이다.

**(3).** $\beta(1) = \tfrac{1}{2} = \lambda(0)$이므로 경로 (3)에 의해 $\beta \ast \lambda$는 $\tfrac{1}{4}$에서 $1$로 가는 $[0, 1]$의 연속 경로이고, $\alpha(1) = \tfrac{1}{4}$이므로 $\alpha \ast (\beta \ast \lambda)$는 $0$에서 $1$로 가는 $[0, 1]$의 연속 경로이다. 그 값을 셈하면, $s \le \tfrac{1}{2}$이면 $\alpha(2s) = s/2$이다. $s \ge \tfrac{1}{2}$이면 $(\beta \ast \lambda)(2s - 1)$이고, $2s - 1 \le \tfrac{1}{2}$, 곧 $s \le \tfrac{3}{4}$이면 $\beta(4s - 2) = (4s - 1)/4 = s - \tfrac{1}{4}$, $s \ge \tfrac{3}{4}$이면 $\lambda(4s - 3) = (4s - 2)/2 = 2s - 1$이다. 따라서 $\varphi_3 = \alpha \ast (\beta \ast \lambda)$이고, 이 등식이 $\varphi_3$이 함수로 잘 정해지고 연속이며 $\varphi_3(0) = 0$, $\varphi_3(1) = 1$임을 준다.

$\gamma(1) = \delta(0)$이고 $\delta(1) = \varepsilon(0)$이라 하자. 경로 (3)에 의해 $(\gamma \ast \delta)(1) = \delta(1) = \varepsilon(0)$이므로 $L = (\gamma \ast \delta) \ast \varepsilon$이 정의되고, 같은 방식으로 $R = \gamma \ast (\delta \ast \varepsilon)$이 정의된다. $L$은 $[0, 1]$에서 $X$로의 연속함수이므로 경로 (4)를 $f = L$로 두 번 쓰면
$$
\begin{aligned}
L \circ \varphi_3 &= (L \circ \alpha) \ast \bigl((L \circ \beta) \\
&\qquad \ast (L \circ \lambda)\bigr)
\end{aligned}
$$
이다. $v \in [0, 1]$이면 $v/4 \le \tfrac{1}{4} \le \tfrac{1}{2}$이고 $2 \cdot v/4 = v/2 \le \tfrac{1}{2}$이므로 $L(\alpha(v)) = (\gamma \ast \delta)(v/2) = \gamma(v)$이다. $\tfrac{1}{4} \le (v + 1)/4 \le \tfrac{1}{2}$이므로 $L(\beta(v)) = (\gamma \ast \delta)((v + 1)/2)$이고 $(v + 1)/2 \ge \tfrac{1}{2}$이므로 이것은 $\delta(v + 1 - 1) = \delta(v)$이다. $(v + 1)/2 \ge \tfrac{1}{2}$이므로 $L(\lambda(v)) = \varepsilon(v + 1 - 1) = \varepsilon(v)$이다. 경계에서 두 식이 모두 쓰이는 점에서는 경로 (3)에 의해 두 값이 같으므로 어느 식을 써도 된다. 따라서 $L \circ \alpha = \gamma$, $L \circ \beta = \delta$, $L \circ \lambda = \varepsilon$이고 $L \circ \varphi_3 = \gamma \ast (\delta \ast \varepsilon) = R$이다. 매개변수 (3)에 의해 $R = L \circ \varphi_3$은 $L$과 경로 호모토픽이다.

류의 등식: $\delta \ast \varepsilon$은 $y$에서 $w$로 가므로 (2)의 (i)를 두 번 쓰면 $[\gamma]([\delta][\varepsilon]) = [\gamma][\delta \ast \varepsilon] = [R]$이고, 같은 방식으로 $([\gamma][\delta])[\varepsilon] = [L]$이다. 동치 (5)의 (ii)에 의해 $[R] = [L]$이다.

정의되는 조건: $[\delta][\varepsilon]$은 $\delta(1) = \varepsilon(0)$일 때 정의되고, 그때 그것은 $\delta(0)$에서 시작하는 연속 경로의 경로류이므로 $[\gamma]([\delta][\varepsilon])$은 그에 더해 $\gamma(1) = \delta(0)$일 때 정의된다. 다른 쪽도 같은 방식으로 같은 두 조건이다.

**(4).** $i(1) = 1 = c_1(0)$이므로 $i \ast c_1$은 $0$에서 $1$로 가는 $[0, 1]$의 연속 경로이고, $s \le \tfrac{1}{2}$에서 $i(2s) = 2s$, $s \ge \tfrac{1}{2}$에서 $c_1(2s - 1) = 1$의 값을 가지므로 $\varphi_1 = i \ast c_1$이다. 같은 방식으로 $c_0(1) = 0 = i(0)$이고 $\varphi_2 = c_0 \ast i$이며 $0$에서 $1$로 간다. 경로 (4)를 $f = \gamma$로 쓰면 $\gamma \circ \varphi_1 = (\gamma \circ i) \ast (\gamma \circ c_1)$이고, $\gamma \circ i = \gamma$, $\gamma \circ c_1$은 모든 점에서 값이 $\gamma(1) = y$이므로 $\delta$이다. 따라서 $\gamma \circ \varphi_1 = \gamma \ast \delta$이다. 같은 방식으로 $\gamma \circ \varphi_2 = \varepsilon \ast \gamma$이다. 매개변수 (3)에 의해 두 연속 경로는 $\gamma$와 경로 호모토픽이고, $\delta$는 $y$에서 $y$로, $\varepsilon$은 $x$에서 $x$로 가므로 (2)의 (i)와 동치 (5)의 (ii)에 의해 $[\gamma][\delta] = [\gamma \ast \delta] = [\gamma]$, $[\varepsilon][\gamma] = [\gamma]$이다.

**(5).** (i) 경로 (2)에 의해 $i^-$는 $1$에서 $0$으로 가는 $[0, 1]$의 연속 경로이고 $i(1) = 1 = i^-(0)$이므로, 경로 (3)에 의해 $i \ast i^-$는 $0$에서 $0$으로 가는 연속 경로이다. 그 값은 $s \le \tfrac{1}{2}$에서 $i(2s) = 2s$, $s \ge \tfrac{1}{2}$에서 $i^-(2s - 1) = 1 - (2s - 1) = 2 - 2s$이다. 경로 (4)를 $f = \gamma$로 쓰면 $\gamma \circ (i \ast i^-) = (\gamma \circ i) \ast (\gamma \circ i^-)$이고, $\gamma \circ i = \gamma$이며 경로 (4)에 의해 $\gamma \circ i^- = (\gamma \circ i)^- = \gamma^-$이다.

(ii) $(i \ast i^-)(0) = (i \ast i^-)(1) = 0$이므로 매개변수 (4)를 $a = 0$으로 쓰면 $\gamma \ast \gamma^- = \gamma \circ (i \ast i^-)$는 $\gamma(0) = x$의 상수 연속 경로와 경로 호모토픽이다. 경로 (2)에 의해 $\gamma^-$는 $y$에서 $x$로 가는 연속 경로이고 $(\gamma^-)^- = \gamma$이므로, 방금 것을 $\gamma^-$에 쓰면 $\gamma^- \ast \gamma = \gamma^- \ast (\gamma^-)^-$는 $\gamma^-(0) = y$의 상수 연속 경로와 경로 호모토픽이다. 류의 등식은 (2)의 (i)와 동치 (5)의 (ii)에서 나온다.

(iii) $\gamma' \in [\gamma]$이면 $\gamma'$은 $\gamma$와 경로 호모토픽이므로 경로 호모토피 (5)에 의해 $(\gamma')^-$은 $\gamma^-$와 경로 호모토픽이고, $(\gamma')^-$은 경로 (2)에 의해 $X$의 연속 경로이므로 $(\gamma')^- \in [\gamma^-]$이다.

**(6).** (i) $\gamma' \in [\gamma]$이면 $\gamma'$은 $\gamma$와 경로 호모토픽이므로 경로 호모토피 (3)에 의해 $f \circ \gamma'$은 $f \circ \gamma$와 경로 호모토픽이고, 경로 (4)에 의해 $f \circ \gamma'$은 $Y$의 연속 경로이므로 $f \circ \gamma' \in [f \circ \gamma]$이다.

(ii) 첫 등식은 경로 (4)이다. 경로 (4)에 의해 $f \circ \gamma$는 $f(x)$에서 $f(y)$로, $f \circ \delta$는 $f(y)$에서 $f(z)$로 가므로 (2)의 (i)에 의해 $[f \circ \gamma][f \circ \delta] = [(f \circ \gamma) \ast (f \circ \delta)] = [f \circ (\gamma \ast \delta)]$이다.

(iii) 경로 (4)에 의해 $f \circ \gamma^- = (f \circ \gamma)^-$이므로 두 경로류는 같다. $x$의 상수 연속 경로와 $f$의 합성은 모든 점에서 값이 $f(x)$이다.
:::

## 예시와 반례

:::example[실수 위에서 상수 연속 경로를 뒤에 붙이기]
$X = \mathbb{R}$이고 $\gamma(s) = s$를 $0$에서 $1$로 가는 연속 경로, $\delta$를 $1$의 상수 연속 경로라 하자. $\gamma \ast \delta$는 $s \le \tfrac{1}{2}$에서 $2s$, $s \ge \tfrac{1}{2}$에서 $1$의 값을 가져 $\varphi_1$과 같은 식이다. (4)와 [[reparametrization-of-paths|매개변수 바꾸기]]의 (3)에 의해 $F(s, t) = (1 - t)\varphi_1(s) + ts$는 $\gamma \ast \delta$에서 $\gamma$로의 경로 호모토피이다. 예컨대 $s = \tfrac{3}{4}$에서 $F(\tfrac{3}{4}, t) = 1 - \tfrac{t}{4}$는 $t = 0$일 때 $1$, $t = 1$일 때 $\tfrac{3}{4}$이고, $F(0, t) = 0$, $F(1, t) = 1$이다.
:::

:::counterexample[끝점이 맞지 않으면 곱이 없다]
$X = \mathbb{R}$이고 $\gamma(s) = s$라 하자. $\gamma$는 $0$에서 $1$로 가고 $\gamma(1) = 1 \ne 0 = \gamma(0)$이므로 $\gamma \ast \gamma$는 정의되지 않고 $[\gamma][\gamma]$도 정의되지 않는다. 경로류의 곱은 모든 두 경로류 사이의 연산이 아니라, 앞의 끝점과 뒤의 시작점이 같을 때만 정의된다. 반면 $\gamma^-$는 $1$에서 $0$으로 가므로 $[\gamma][\gamma^-]$는 정의되고, (5)에 의해 $0$의 상수 연속 경로의 경로류이다.
:::

## 확인 질문

:::check[$\gamma$, $\delta$, $\varepsilon$이 (3)과 같을 때, $s = \tfrac{5}{8}$에서 $\gamma \ast (\delta \ast \varepsilon)$의 값과 $\bigl((\gamma \ast \delta) \ast \varepsilon\bigr)(\varphi_3(\tfrac{5}{8}))$의 값은 각각 무엇인가?]
둘 다 $\delta(\tfrac{1}{2})$이다. $\tfrac{5}{8} \ge \tfrac{1}{2}$이므로 $\gamma \ast (\delta \ast \varepsilon)$의 값은 $(\delta \ast \varepsilon)(\tfrac{1}{4}) = \delta(\tfrac{1}{2})$이다. $\tfrac{1}{2} \le \tfrac{5}{8} \le \tfrac{3}{4}$이므로 $\varphi_3(\tfrac{5}{8}) = \tfrac{3}{8}$이고, $\tfrac{3}{8} \le \tfrac{1}{2}$이므로 $\bigl((\gamma \ast \delta) \ast \varepsilon\bigr)(\tfrac{3}{8}) = (\gamma \ast \delta)(\tfrac{3}{4}) = \delta(\tfrac{1}{2})$이다.
:::

:::check[$\gamma$가 $x$에서 $y$로 가고 $x \ne y$이면 $[\gamma][\gamma^-]$와 $[\gamma^-][\gamma]$는 같은가?]
같지 않다. (5)에 의해 앞의 것은 $x$의 상수 연속 경로의 경로류이고 뒤의 것은 $y$의 상수 연속 경로의 경로류이다. [[path-homotopy]]의 (6)에 의해 앞의 것의 원소는 모두 끝점이 $x$이고 뒤의 것의 원소는 모두 끝점이 $y$이며, 두 경로류는 각각 원소를 갖는다. $x \ne y$이므로 두 집합은 다르다.
:::
