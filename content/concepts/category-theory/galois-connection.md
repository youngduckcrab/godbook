---
title: 갈루아 연결
title_en: Galois Connection
aliases: [순서집합 사이의 수반, 순서집합의 수반 함자 정리, 상과 역상의 수반, 폐포와 포함의 수반, Galois connection, adjunction between ordered sets, adjoint functor theorem for ordered sets]
kind: theorem
field: category-theory
msc: ["18A40", "06A15"]
level: undergrad
summary: 준순서집합 사이의 두 함수 f, g 가 "f(s) ≤ t 인 것은 정확히 s ≤ g(t) 일 때"를 만족하면 갈루아 연결이라 한다. 갈루아 연결은 준순서가 정하는 범주 사이의 수반과 같은 것이고, 두 함수는 순서를 지키며 s ≤ g(f(s)), f(g(t)) ≤ t 로 판정된다. 부분순서이면 g 가 f 를 최소 원소로 정하고, 모든 부분집합이 하한을 갖는 순서집합에서는 g 가 하한을 지키는 것이 왼쪽 짝이 있을 조건이다. 상과 역상, 폐포와 포함이 예이다.
requires: [set, subset, power-set, function, image-and-preimage, partial-order, bounds-in-a-partially-ordered-set, topological-space, closed-set, interior-and-closure, category, functor, preorder, small-categories-as-structures, examples-of-functors, adjunction, unit-counit-and-triangle-identities, comma-category, floor-function]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.2절 Adjunctions via units and counits, Example 2.2.7, pp.54–55 (bct.txt:2555–2597), 연습문제 2.2.10, pp.56–57 (bct.txt:2663–2674), 연습문제 2.2.13, p.57 (bct.txt:2692–2703). 6.3절 Interactions between adjoint functors and limits, Adjoint functor theorems 소절, p.159 (bct.txt:7333–7339), Proposition 6.3.7과 식 (6.19), p.160 (bct.txt:7353–7389), Example 6.3.8, p.161 (bct.txt:7392–7398)
    checked: original
    note: "이름 '갈루아 연결'은 이 사이트가 붙였다. 출처는 이 개념을 'An adjunction between ordered sets'(Example 2.2.7)라고만 부르고, 출처 전체에서 'Galois' 는 3.3절 Historical remarks 의 한 문장(p.79, bct.txt:3640, 'Galois theory')에만 나온다. 출처 Example 2.2.7(pp.54–55)은 순서집합 사이의 수반이 식 (2.6) 'f(a) ≤ b ⇔ a ≤ g(b)' 를 만족하는 순서를 지키는 함수의 쌍이라 하고, 까닭으로 양쪽 사상 집합이 원소가 많아야 하나라서 둘 다 비었거나 둘 다 비지 않았을 때만 전단사가 있고 자연성은 저절로 성립한다는 것을 적는다. 이 항목의 (4)는 그것이고, 출처의 순서집합(ordered set, 부분순서집합) 대신 준순서집합에서 진술했다. 출처는 순서를 지키는 함수의 쌍에서 시작하지만, 이 항목은 갈루아 연결을 식 하나로 정의하고 (1)에서 두 함수가 순서를 지킨다는 것을 증명한다. 같은 예가 'The unit of the adjunction above is the statement that a ≤ gf(a) for all a ∈ A, and the counit is the statement that fg(b) ≤ b for all b ∈ B' 라 하고 식 (2.6)이 그 둘과 같다고 하며, 직접 증명은 연습문제 2.2.10(pp.56–57)으로 남긴다. 이 항목의 (1)과 (2)가 그 직접 증명이다. 같은 예의 마지막 문단이 위상공간에서 폐포 Cl 과 닫힌집합의 포함 i 가 수반 Cl ⊣ i 라는 것을 적고, 이것이 (7)의 (ii)의 첫 문장이다. 열린집합과 내부의 쌍은 출처의 그 문단에 없고 이 항목이 더했다. (7)의 (i)은 출처 연습문제 2.2.13(a)(p.57)이다. 연습문제는 역상 f* : P(L) → P(K) 의 왼쪽과 오른쪽 수반을 찾으라고 하고 답은 적지 않는다. 연습문제 2.2.13(b)는 사영 p 의 역상 p* 에 대해 'the left adjoint to p* is often written as ∃_Y, and the right adjoint as ∀_Y' 라는 힌트를 주고, (7)의 (i)의 h^→ 와 ∀_h 는 그 두 수반과 같은 꼴이다. (6)은 출처 Proposition 6.3.7(p.160) 'Adjoint functor theorem for ordered sets' 이다. 출처는 A 가 순서집합, B 가 완비 순서집합(모든 부분집합이 하한(meet)을 갖는 것, p.160), G : B → A 가 순서를 지키는 함수일 때 'G has a left adjoint ⇔ G preserves meets' 를 진술하고, ⇐ 만 증명하며 ⇒ 는 Theorem 6.3.1(오른쪽 수반은 극한을 지킨다)에서 곧바로 나온다고 한다(p.159). 출처의 ⇐ 증명은 Corollary 2.3.7 로 (A ⇒ G) 의 시작 대상을 찾는 것이고, 시작 대상이 {B ∈ B | A ≤ G(B)} 의 하한이라는 것을 보인 뒤 식 (6.19)로 F(A) 를 그 하한으로 적는다. 이 항목의 (6)은 ⇒ 도 극한을 쓰지 않고 직접 증명하고, ⇐ 는 (5)의 최소 원소 판정으로 한다. (5)는 출처의 그 증명이 쓰는 관찰(A 에서 G 로의 쉼표 범주의 시작 대상이 {B ∈ B | A ≤ G(B)} 의 최소 원소라는 것)을 진술로 올린 것이다. 출처 Example 6.3.8(p.161)은 A = 1 인 경우로 완비 순서집합에 최소 원소가 있음을 본다. 이 항목의 예시 '원소 하나인 순서집합과의 갈루아 연결'이 같은 경우이다. 예시 '정수의 포함과 바닥 함수'의 바닥 함수는 floor-function 의 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
준순서, 준순서집합, 역관계 $\succeq$, 준순서를 부분집합으로 제한한 준순서, 준순서집합 사이의 순서를 지키는 함수는 [[preorder|준순서]]의 것이고, 부분순서, 거꾸로 된 순서, $(\mathbb{Z}, \le)$, $(\mathbb{R}, \le)$, $(\mathscr{P}(X), \subseteq)$는 [[partial-order|부분순서와 전순서]]의 것이다. 부분순서집합의 하계, 최소 원소, 최대 원소, 하한 $\inf E$, $\min E$, $\max E$는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 상 $h(X)$와 역상 $h^{-1}(Y)$는 [[image-and-preimage|상과 역상]]의 것이고, 위상공간, 열린집합, 닫힌집합, 폐포 $\overline{A}$, 내부 $\operatorname{Int} A$는 [[topological-space]], [[closed-set]], [[interior-and-closure|내부와 폐포]]의 것이다. 준순서집합의 범주 $\mathscr{C}_{\preceq}$는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이고, 순서를 지키는 함수 $f$가 주는 함자 $F_f$는 [[examples-of-functors|함자의 예]]의 (6)의 것이다. 수반과 $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다.

이 항목에서 $(S, \preceq_1)$과 $(T, \preceq_2)$는 준순서집합이다.

**갈루아 연결.** 함수 $f : S \to T$와 $g : T \to S$의 순서쌍 $(f, g)$가 $(S, \preceq_1)$과 $(T, \preceq_2)$ 사이의 **갈루아 연결**(Galois connection)인 것은 정확히 모든 $s \in S$와 $t \in T$에서 "$f(s) \preceq_2 t$인 것은 정확히 $s \preceq_1 g(t)$일 때"가 성립할 때이다.

$g : T \to S$와 $s \in S$에 대하여 $T$의 부분집합 $\{t \in T : s \preceq_1 g(t)\}$를 $E_s$로 쓴다.

다음이 성립한다.

1. (순서를 지킨다) $(f, g)$가 갈루아 연결이면 $f$와 $g$는 순서를 지키는 함수이고, 모든 $s \in S$와 $t \in T$에서 $s \preceq_1 g(f(s))$이고 $f(g(t)) \preceq_2 t$이다.
2. (판정) $f : S \to T$와 $g : T \to S$가 순서를 지키는 함수이고 모든 $s \in S$와 $t \in T$에서 $s \preceq_1 g(f(s))$이고 $f(g(t)) \preceq_2 t$이면 $(f, g)$는 갈루아 연결이다.
3. (뒤집기) $(f, g)$가 $(S, \preceq_1)$과 $(T, \preceq_2)$ 사이의 갈루아 연결인 것은 정확히 $(g, f)$가 $(T, \succeq_2)$와 $(S, \succeq_1)$ 사이의 갈루아 연결일 때이다.
4. (수반과 같은 것) $f : S \to T$와 $g : T \to S$가 순서를 지키는 함수라 하자.
   - (i) $F_f \dashv F_g$인 것은 정확히 $(f, g)$가 갈루아 연결일 때이다. 이때 $F_f$와 $F_g$ 사이의 수반은 하나뿐이고, 그것은 $\varphi_{s,t}((f(s), t)) = (s, g(t))$인 $\varphi$이다.
   - (ii) (i)의 수반의 단위와 쌍대단위는 $\eta_s = (s, g(f(s)))$, $\varepsilon_t = (f(g(t)), t)$이다.
   - (iii) $F : \mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$와 $G : \mathscr{C}_{\preceq_2} \to \mathscr{C}_{\preceq_1}$이 함자이면 $F \dashv G$인 것은 정확히 $(F_{\mathrm{Ob}}, G_{\mathrm{Ob}})$가 갈루아 연결일 때이다.
5. (한쪽이 다른 쪽을 정한다)
   - (i) $\preceq_2$가 부분순서이고 $g : T \to S$가 순서를 지키는 함수라 하자. $(f, g)$가 갈루아 연결인 함수 $f : S \to T$가 있는 것은 정확히 모든 $s \in S$에서 $E_s$가 최소 원소를 가질 때이다. 이때 그런 $f$는 하나뿐이고 $f(s) = \min E_s$이다.
   - (ii) $\preceq_1$이 부분순서이고 $f : S \to T$가 순서를 지키는 함수라 하자. $(f, g)$가 갈루아 연결인 함수 $g : T \to S$가 있는 것은 정확히 모든 $t \in T$에서 $\{s \in S : f(s) \preceq_2 t\}$가 최대 원소를 가질 때이다. 이때 그런 $g$는 하나뿐이고 $g(t)$는 그 최대 원소이다.
6. (순서집합의 수반 함자 정리) $\preceq_1$과 $\preceq_2$가 부분순서이고, $T$의 모든 부분집합이 $(T, \preceq_2)$에서 하한을 가지며, $g : T \to S$가 순서를 지키는 함수라 하자. $(f, g)$가 갈루아 연결인 함수 $f : S \to T$가 있는 것은 정확히 $T$의 모든 부분집합 $E$에서 $g(\inf E)$가 $(S, \preceq_1)$에서 $g(E)$의 하한일 때이다. 이때 $f(s) = \inf E_s$이다.
7. (예)
   - (i) (상과 역상) $h : K \to L$이 함수라 하자. $X \subseteq K$에서의 값이 $h(X)$인 함수 $h^{\rightarrow} : \mathscr{P}(K) \to \mathscr{P}(L)$과 $Y \subseteq L$에서의 값이 $h^{-1}(Y)$인 함수 $h^{\leftarrow} : \mathscr{P}(L) \to \mathscr{P}(K)$에 대하여 $(h^{\rightarrow}, h^{\leftarrow})$는 $(\mathscr{P}(K), \subseteq)$와 $(\mathscr{P}(L), \subseteq)$ 사이의 갈루아 연결이다. $X \subseteq K$에서의 값이
     $$
     \begin{aligned}
     \forall_h(X) = \{y \in L :\ &h^{-1}(\{y\}) \\
     &\subseteq X\}
     \end{aligned}
     $$
     인 함수 $\forall_h : \mathscr{P}(K) \to \mathscr{P}(L)$에 대하여 $(h^{\leftarrow}, \forall_h)$는 $(\mathscr{P}(L), \subseteq)$와 $(\mathscr{P}(K), \subseteq)$ 사이의 갈루아 연결이다.
   - (ii) (폐포와 내부) $(X, \mathcal{T})$가 위상공간이고 $\mathcal{C}$가 닫힌집합 전체의 집합이라 하자. $\mathcal{C}$와 $\mathcal{T}$에는 $(\mathscr{P}(X), \subseteq)$의 순서를 제한한 순서를 준다. $A \subseteq X$에서의 값이 $\overline{A}$인 함수 $\mathrm{cl} : \mathscr{P}(X) \to \mathcal{C}$와 포함 $i : \mathcal{C} \to \mathscr{P}(X)$에 대하여 $(\mathrm{cl}, i)$는 $(\mathscr{P}(X), \subseteq)$와 $(\mathcal{C}, \subseteq)$ 사이의 갈루아 연결이다. 포함 $j : \mathcal{T} \to \mathscr{P}(X)$와 $A \subseteq X$에서의 값이 $\operatorname{Int} A$인 함수 $\mathrm{int} : \mathscr{P}(X) \to \mathcal{T}$에 대하여 $(j, \mathrm{int})$는 $(\mathcal{T}, \subseteq)$와 $(\mathscr{P}(X), \subseteq)$ 사이의 갈루아 연결이다.
:::

:::english
Let $(S, \preceq_1)$ and $(T, \preceq_2)$ be preordered sets. A pair of functions $f : S \to T$, $g : T \to S$ is a **Galois connection** if $f(s) \preceq_2 t$ holds exactly when $s \preceq_1 g(t)$. Then $f$ and $g$ are order-preserving with $s \preceq_1 g(f(s))$ and $f(g(t)) \preceq_2 t$, and conversely these conditions characterize Galois connections. Galois connections are exactly the adjunctions between the categories $\mathscr{C}_{\preceq_1}$ and $\mathscr{C}_{\preceq_2}$, and each such adjunction is unique. If $\preceq_2$ is a partial order, a monotone $g$ has a partner $f$ exactly when every set $\{t : s \preceq_1 g(t)\}$ has a least element, which is then $f(s)$. (Adjoint functor theorem for ordered sets) If both are partial orders and every subset of $T$ has an infimum, a monotone $g$ has a partner $f$ if and only if $g$ preserves all infima. Examples: direct image and preimage, preimage and $\forall_h$, closure and the inclusion of closed sets, the inclusion of open sets and interior.
:::

## 직관

준순서가 정하는 범주에서는 두 대상 사이의 사상이 많아야 하나이고, 사상이 있다는 것이 곧 "$\preceq$"입니다. 그래서 사상 집합 사이의 전단사는 "둘 다 비었거나 둘 다 비지 않았다"는 말이 되고, 수반은 "$f(s) \preceq t$와 $s \preceq g(t)$가 같은 때에 성립한다"는 식 하나가 됩니다. 이것이 (4)입니다. 수반의 일반론이 이 경우에는 순서의 말로 짧게 줄어들어서, 갈루아 연결은 수반을 손으로 계산해 볼 수 있는 가장 쉬운 예입니다.

$g$가 정해져 있을 때 $f(s)$는 "$s \preceq g(t)$가 되는 $t$ 가운데 가장 작은 것"입니다(5). $\preceq_2$가 부분순서이면 이것은 [[comma-category|쉼표 범주]]의 말로 $s$에서 $F_g$로의 보편 화살을 찾는 일이고, 집합 $E_s$의 최소 원소가 그 쉼표 범주의 시작 대상 구실을 합니다. 모든 부분집합이 하한을 가지면 그 하한을 후보로 삼을 수 있고, 후보가 실제로 $E_s$에 들어가는지가 $g$가 하한을 지키는지에 달려 있습니다. 이것이 (6)입니다.

(7)의 예에서 $X \subseteq h^{-1}(h(X))$와 $h(h^{-1}(Y)) \subseteq Y$는 (1)의 두 부등식이고, $A \subseteq \overline{A}$는 폐포 쪽의 $s \preceq_1 g(f(s))$입니다. 어느 것도 일반적으로 등호가 아닙니다.

## 증명

:::idea
(1)과 (2)는 정의의 식에 $t = f(s)$나 $s = g(t)$를 넣고 추이성을 쓰는 것입니다. (4)는 사상 집합의 원소가 많아야 하나라는 것만 씁니다. (5)는 $f(s)$가 $E_s$의 최소 원소라는 것을 두 방향으로 보이고, (6)은 하한을 지키는 것과 하한이 $E_s$에 들어가는 것을 잇습니다. 극한이나 보편 화살의 일반론은 쓰지 않습니다.
:::

:::proof
**(1)** $(f, g)$가 갈루아 연결이라 하자. $\preceq_2$는 반사적이므로 $f(s) \preceq_2 f(s)$이고, 정의의 식에 $t = f(s)$를 넣으면 $s \preceq_1 g(f(s))$이다. 마찬가지로 $g(t) \preceq_1 g(t)$이고 $s = g(t)$를 넣으면 $f(g(t)) \preceq_2 t$이다. $s \preceq_1 s'$이면 $s' \preceq_1 g(f(s'))$과 추이성에 의해 $s \preceq_1 g(f(s'))$이고, 정의의 식에 의해 $f(s) \preceq_2 f(s')$이다. $t \preceq_2 t'$이면 $f(g(t)) \preceq_2 t$와 추이성에 의해 $f(g(t)) \preceq_2 t'$이고, 정의의 식에 의해 $g(t) \preceq_1 g(t')$이다.

**(2)** $f(s) \preceq_2 t$이면 $g$가 순서를 지키므로 $g(f(s)) \preceq_1 g(t)$이고, $s \preceq_1 g(f(s))$와 추이성에 의해 $s \preceq_1 g(t)$이다. $s \preceq_1 g(t)$이면 $f$가 순서를 지키므로 $f(s) \preceq_2 f(g(t))$이고, $f(g(t)) \preceq_2 t$와 추이성에 의해 $f(s) \preceq_2 t$이다.

**(3)** $(g, f)$가 $(T, \succeq_2)$와 $(S, \succeq_1)$ 사이의 갈루아 연결이라는 것은 모든 $t$, $s$에서 "$g(t) \succeq_1 s$인 것은 정확히 $t \succeq_2 f(s)$일 때"라는 것이다. $\succeq$의 정의에 의해 이것은 "$s \preceq_1 g(t)$인 것은 정확히 $f(s) \preceq_2 t$일 때"와 같은 말이다. $\succeq_1$, $\succeq_2$가 준순서라는 것은 [[preorder|준순서]]의 (4)이다.

**(4)** (i) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq_2}(f(s), t)$는 $f(s) \preceq_2 t$일 때 $\{(f(s), t)\}$이고 그렇지 않을 때 공집합이며, $\mathscr{C}_{\preceq_1}(s, g(t))$도 같다. 원소가 많아야 하나인 두 집합 사이에 전단사가 있는 것은 정확히 둘 다 공집합이거나 둘 다 원소가 하나일 때이고, 그때 전단사는 하나뿐이다. 따라서 $F_f$와 $F_g$ 사이의 수반의 전단사 조건을 만족하는 $\varphi$가 있는 것은 정확히 $(f, g)$가 갈루아 연결일 때이고, 그때 그런 $\varphi$는 하나뿐이며 그 값은 $\varphi_{s,t}((f(s), t)) = (s, g(t))$이다. $B$에 대한 자연성과 $A$에 대한 자연성은 각각 $\mathscr{C}_{\preceq_1}(s, g(t'))$와 $\mathscr{C}_{\preceq_1}(s', g(t))$의 두 원소가 같다는 식이므로, 이 집합들의 원소가 많아야 하나라서 저절로 성립한다.

(ii) $\eta_s = \varphi_{s,f(s)}(1_{f(s)})$는 $\mathscr{C}_{\preceq_1}(s, g(f(s)))$의 원소이고 그 집합의 원소는 $(s, g(f(s)))$뿐이다. $\varepsilon_t$도 $\mathscr{C}_{\preceq_2}(f(g(t)), t)$의 원소이므로 $(f(g(t)), t)$이다.

(iii) [[examples-of-functors|함자의 예]]의 (6)에 의해 $F = F_{F_{\mathrm{Ob}}}$이고 $G = F_{G_{\mathrm{Ob}}}$이며 $F_{\mathrm{Ob}}$과 $G_{\mathrm{Ob}}$은 순서를 지키는 함수이다. 따라서 (i)에서 나온다.

**(5)** (i) $(f, g)$가 갈루아 연결이라 하자. $f(s) \preceq_2 f(s)$이므로 $s \preceq_1 g(f(s))$이고, 곧 $f(s) \in E_s$이다. $t \in E_s$이면 $s \preceq_1 g(t)$이므로 $f(s) \preceq_2 t$이다. 따라서 $f(s)$는 $E_s$의 최소 원소이다. [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (2)에 의해 최소 원소는 하나뿐이므로 $f(s) = \min E_s$이고, 그런 $f$는 하나뿐이다.

거꾸로 모든 $s$에서 $E_s$가 최소 원소를 갖는다고 하자. 최소 원소는 하나뿐이므로 $s$에서의 값이 $\min E_s$인 함수 $f : S \to T$가 정해진다. $f(s) \preceq_2 t$라 하자. $f(s) \in E_s$이므로 $s \preceq_1 g(f(s))$이고, $g$가 순서를 지키므로 $g(f(s)) \preceq_1 g(t)$이며, 추이성에 의해 $s \preceq_1 g(t)$이다. 거꾸로 $s \preceq_1 g(t)$이면 $t \in E_s$이므로 $\min E_s \preceq_2 t$, 곧 $f(s) \preceq_2 t$이다. 따라서 $(f, g)$는 갈루아 연결이다.

(ii) (3)에 의해 $(f, g)$가 갈루아 연결인 것은 정확히 $(g, f)$가 $(T, \succeq_2)$와 $(S, \succeq_1)$ 사이의 갈루아 연결일 때이다. $\succeq_1$은 [[partial-order|부분순서와 전순서]]의 (5)에 의해 부분순서이고, $f$는 $(S, \succeq_1)$에서 $(T, \succeq_2)$로도 순서를 지킨다. 그러니 (i)을 $(T, \succeq_2)$, $(S, \succeq_1)$과 $f$에 쓰면, $g$가 있는 것은 정확히 모든 $t$에서 $\{s \in S : t \succeq_2 f(s)\}$가 $(S, \succeq_1)$에서 최소 원소를 가질 때이고, 이때 $g(t)$는 그 최소 원소이다. [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)에 의해 $(S, \succeq_1)$에서의 최소 원소는 $(S, \preceq_1)$에서의 최대 원소이다.

**(6)** 먼저 $(f, g)$가 갈루아 연결이라 하자. $E \subseteq T$이고 $m = \inf E$라 하자. $e \in E$이면 $m \preceq_2 e$이고 $g$가 순서를 지키므로 $g(m) \preceq_1 g(e)$이다. 따라서 $g(m)$은 $g(E)$의 하계이다. $u \in S$가 $g(E)$의 하계이면 모든 $e \in E$에서 $u \preceq_1 g(e)$이므로 $f(u) \preceq_2 e$이고, 곧 $f(u)$는 $E$의 하계이다. 하한의 정의에 의해 $f(u) \preceq_2 m$이고, 따라서 $u \preceq_1 g(m)$이다. 그러므로 $g(m)$은 $g(E)$의 하한이다.

거꾸로 $T$의 모든 부분집합 $E$에서 $g(\inf E)$가 $g(E)$의 하한이라 하자. $s \in S$이고 $m = \inf E_s$라 하자. $E_s$의 정의에 의해 $s$는 $g(E_s)$의 하계이고, 가정에 의해 $g(m)$은 $g(E_s)$의 하한이므로 $s \preceq_1 g(m)$이다. 곧 $m \in E_s$이다. $m$은 $E_s$의 하계이고 $E_s$에 속하므로 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (4)에 의해 $E_s$의 최소 원소이다. 따라서 모든 $E_s$가 최소 원소를 갖고, (5)의 (i)에 의해 $(f, g)$가 갈루아 연결인 $f$가 있으며 $f(s) = \min E_s = \inf E_s$이다.

**(7)** (i) $h(X) \subseteq Y$인 것은 정확히 모든 $x \in X$에서 $h(x) \in Y$일 때, 곧 $X \subseteq h^{-1}(Y)$일 때이다. 다음으로 $h^{-1}(Y) \subseteq X$라 하고 $y \in Y$라 하자. $x \in h^{-1}(\{y\})$이면 $h(x) = y \in Y$이므로 $x \in h^{-1}(Y) \subseteq X$이다. 따라서 $h^{-1}(\{y\}) \subseteq X$이고 $y \in \forall_h(X)$이다. 거꾸로 $Y \subseteq \forall_h(X)$라 하고 $x \in h^{-1}(Y)$라 하자. $h(x) \in Y$이므로 $h^{-1}(\{h(x)\}) \subseteq X$이고, $x \in h^{-1}(\{h(x)\})$이므로 $x \in X$이다. 따라서 $h^{-1}(Y) \subseteq X$인 것은 정확히 $Y \subseteq \forall_h(X)$일 때이다.

(ii) [[interior-and-closure|내부와 폐포]]의 (1)에 의해 $\overline{A}$는 닫힌집합이고 $\operatorname{Int} A$는 열린집합이므로 $\mathrm{cl}$과 $\mathrm{int}$는 함수로 정해진다. $F$가 닫힌집합이라 하자. $\overline{A} \subseteq F$이면 같은 항목의 (1)의 $A \subseteq \overline{A}$에 의해 $A \subseteq F$이고, $A \subseteq F$이면 같은 항목의 (2)에 의해 $\overline{A} \subseteq F$이다. 곧 $\mathrm{cl}(A) \subseteq F$인 것은 정확히 $A \subseteq i(F)$일 때이다. $U$가 열린집합이라 하자. $U \subseteq \operatorname{Int} A$이면 (1)의 $\operatorname{Int} A \subseteq A$에 의해 $U \subseteq A$이고, $U \subseteq A$이면 (2)에 의해 $U \subseteq \operatorname{Int} A$이다. 곧 $j(U) \subseteq A$인 것은 정확히 $U \subseteq \mathrm{int}(A)$일 때이다.
:::

## 예시와 반례

:::example[정수의 포함과 바닥 함수]
$\iota : \mathbb{Z} \to \mathbb{R}$이 정수를 그 자신으로 보내는 함수이고 $\lfloor \cdot \rfloor : \mathbb{R} \to \mathbb{Z}$가 [[floor-function|바닥 함수]]라 합시다. 그 항목의 (1)의 (i)에 의해 모든 정수 $m$과 실수 $x$에서 $m \le x$인 것은 정확히 $m \le \lfloor x \rfloor$일 때이므로, $(\iota, \lfloor \cdot \rfloor)$는 $(\mathbb{Z}, \le)$와 $(\mathbb{R}, \le)$ 사이의 갈루아 연결입니다. (4)에 의해 $F_\iota \dashv F_{\lfloor \cdot \rfloor}$이고, 단위의 성분은 $(m, \lfloor m \rfloor) = (m, m)$, 쌍대단위의 성분은 $(\lfloor x \rfloor, x)$입니다. (5)의 (ii)는 $\lfloor x \rfloor$가 $\{m \in \mathbb{Z} : m \le x\}$의 최대 원소라는 것이고, 이것은 바닥의 정의와 같습니다.
:::

:::example[원소 하나인 순서집합과의 갈루아 연결]
$S = \{x\}$이고 $\preceq_1 = \{(x, x)\}$라 합시다. $g : T \to S$는 모든 값이 $x$인 함수 하나뿐이고, 모든 $t$에서 $x \preceq_1 g(t)$이므로 $(f, g)$가 갈루아 연결인 것은 정확히 모든 $t \in T$에서 $f(x) \preceq_2 t$일 때입니다. $\preceq_2$가 부분순서이면 이것은 $f(x)$가 $T$의 최소 원소라는 것이고 (5)의 (i)의 $E_x = T$와 맞습니다. $T$의 모든 부분집합이 하한을 가지면, $g(\inf E) = x$는 $g(E)$의 하한입니다($E = \emptyset$이면 $g(E) = \emptyset$이고 그 하한은 $S$의 최대 원소 $x$입니다). 따라서 (6)에 의해 $f$가 있고 $f(x) = \inf E_x = \inf T$이며, 이것은 $T$의 최소 원소입니다.
:::

:::counterexample[공집합인지만 보는 함수]
$T = \mathscr{P}(\{1, 2\})$에 $\subseteq$를, $S = \{0, 1\}$에 정수의 $\le$를 제한한 순서를 주고, $g(\emptyset) = 0$이고 $Y \ne \emptyset$이면 $g(Y) = 1$로 둡시다. $Y \subseteq Y'$이고 $Y \ne \emptyset$이면 $Y' \ne \emptyset$이므로 $g$는 순서를 지킵니다. 그러나 $E_1 = \{\{1\}, \{2\}, \{1, 2\}\}$에는 최소 원소가 없으므로((5)의 (i)), $(f, g)$가 갈루아 연결인 $f$는 없습니다. (6)으로 보면 $E = \{\{1\}, \{2\}\}$의 하한은 $\{1\} \cap \{2\} = \emptyset$이고 $g(\emptyset) = 0$이지만, $g(E) = \{1\}$의 하한은 $1$이어서 $g$는 하한을 지키지 않습니다. $\mathscr{P}(\{1, 2\})$의 모든 부분집합은 하한을 가지므로([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)) (6)의 다른 가정은 모두 채워져 있습니다.
:::

## 확인 질문

:::check[예시 '정수의 포함과 바닥 함수'에서 바닥 함수 ⌊·⌋ 는 다시 갈루아 연결의 왼쪽 함수가 될 수 있는가?]
될 수 없습니다. $(\lfloor \cdot \rfloor, g')$가 $(\mathbb{R}, \le)$와 $(\mathbb{Z}, \le)$ 사이의 갈루아 연결인 $g' : \mathbb{Z} \to \mathbb{R}$가 있다면, (5)의 (ii)에 의해 $\{x \in \mathbb{R} : \lfloor x \rfloor \le 0\}$이 최대 원소를 가져야 합니다. 그 집합은 [[floor-function|바닥 함수]]의 (1)의 (ii)에 의해 $\{x : x < 1\}$인데, $x < 1$이면 $x < \dfrac{x + 1}{2} < 1$이므로 최대 원소가 없습니다.
:::

:::check[(7)의 (i)에서 X ⊆ h^{-1}(h(X)) 가 등호가 아닌 예는 무엇인가?]
$K = \{1, 2\}$, $L = \{0\}$이고 $h$가 두 원소를 모두 $0$으로 보내는 함수라 합시다. $X = \{1\}$이면 $h(X) = \{0\}$이고 $h^{-1}(\{0\}) = \{1, 2\} \ne X$입니다. 같은 $h$에서 $\forall_h(\{1\}) = \emptyset$인데, $h^{-1}(\{0\}) = \{1, 2\}$가 $\{1\}$에 포함되지 않기 때문입니다.
:::
