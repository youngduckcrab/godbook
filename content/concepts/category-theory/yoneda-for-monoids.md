---
title: 모노이드의 요네다 보조정리와 케일리 정리
title_en: The Yoneda Lemma for Monoids and Cayley's Theorem
aliases: [모노이드의 오른쪽 작용, 오른쪽 정칙 작용, 작용과 어울리는 함수, 대상이 하나인 범주의 요네다 보조정리, right action of a monoid, right regular action, Cayley's theorem for monoids]
kind: definition
field: category-theory
msc: ["18A05", "20M30"]
level: undergrad
summary: 모노이드 M 이 집합 S 에 오른쪽에서 작용한다는 것을 정의하고, M 이 정하는 대상이 하나인 범주 𝒞_M 에서 집합의 범주로 가는 반변 함자가 바로 오른쪽 작용이고 그 사이의 자연 변환이 작용과 어울리는 함수임을 보인다. 사상 집합 함자 H_e 는 M 이 곱셈으로 자기 자신에 작용하는 오른쪽 정칙 작용이다. 이때 요네다 보조정리는 "s ∈ S 마다 항등원 e 를 s 로 보내는 작용과 어울리는 함수 M → S 가 정확히 하나 있다"는 것이 되고, 요네다 매장은 모든 모노이드가 함수들의 합성 모노이드 안에 들어간다는 케일리 정리가 된다.
requires: [set, function, cartesian-product, function-composition, binary-operation, injective-surjective-bijective, monoid, group, cayley-theorem, category, opposite-and-product-category, functor, categories-of-structures, natural-transformation, hom-functors, small-categories-as-structures, yoneda-lemma, yoneda-embedding]
sources:
  - ref: leinster-basic-category-theory
    loc: 4.2절 The Yoneda lemma, 연습문제 4.2.3, p.99 (bct.txt:4519–4532). 함자와 작용의 대응은 1.2절 Functors, Example 1.2.8, p.22 (bct.txt:1073–1083) 와 Example 1.2.14, p.24 (bct.txt:1167–1171), 1.3절 Natural transformations, Example 1.3.4, p.29 (bct.txt:1420–1436) 와 Example 1.3.8, p.31 (bct.txt:1504–1505). 왼쪽 정칙 표현은 4.1절 Definitions and examples, Example 4.1.7, p.85 (bct.txt:3902–3907)
    checked: original
    note: "출처 연습문제 4.2.3(p.99)은 모노이드 M 의 바탕 집합에 x · m = xm 으로 준 오른쪽 M-작용을 'right regular representation' 이라 부르고, (a) 하나뿐인 표현가능 함자 M^op → Set 에 대응하는 M-집합이 오른쪽 정칙 표현임을, (b) 오른쪽 M-집합 X 와 x ∈ X 마다 α(1) = x 인 오른쪽 M-집합의 사상 α : M → X 가 하나뿐임을, (c) 그로부터 대상이 하나인 범주의 요네다 보조정리를 끌어내라고 한다. 이 항목의 (3)이 (a), (4)가 (b)와 (c)이다. 출처 Example 1.2.14(p.24)는 함자 G^op → Set 이 오른쪽 G-집합이라 하고 'for essentially the same reasons as in Example 1.2.8' 이라 적으며, Example 1.2.8(p.22)은 함자 G → Set 이 왼쪽 작용 (g′g) · s = g′ · (g · s), 1 · s = s 를 갖춘 집합이라는 것을 보인다. 이 항목의 (1)이 오른쪽 작용판이다. 출처 Example 1.3.4(p.29)는 왼쪽 G-집합 S, T 를 함자로 볼 때 그 사이의 자연 변환이 α(g · s) = g · α(s) 인 함수 α : S → T, 곧 'a map of G-sets' 라고 하고, Example 1.3.8(p.31)은 [G^op, Set] 이 오른쪽 G-집합의 범주라고 적는다. 이 항목의 (2)가 Example 1.3.4 의 오른쪽 작용판이다. 출처는 오른쪽 작용을 Example 1.2.14 에서 함자 G^op → Set 으로 말하고 연습문제 4.2.3 에서 x · m = xm 을 예로 들며, 오른쪽 작용의 등식을 따로 적지는 않는다. 이 항목의 정의는 Example 1.2.8 의 두 등식을 오른쪽으로 옮긴 것이다. 출처 Example 4.1.7(p.85)은 대상이 하나인 범주 위의 표현가능 함자가 동형을 빼면 하나뿐이고 그것이 왼쪽 정칙 표현이라고 한다. 5단원 항목 representable-functor 의 확인 질문 '𝒜 가 대상이 하나인 범주이면 𝒜 위의 표현가능 함자는 몇 개의 대상으로 표현되는가?'가 같은 관찰이다. 출처는 이 연습문제에서 케일리 정리를 말하지 않는다. 이 항목의 (5)와 (6)은 요네다 매장을 𝒞_M 에 쓴 것이 케일리 정리와 같은 진술임을 이 사이트의 cayley-theorem 과 잇는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
모노이드, 항등원 $e$, 연산 $\ast$, 모노이드 준동형과 동형사상은 [[monoid|모노이드]]의 것이고, 닫힌 부분집합과 제한한 연산은 [[binary-operation|이항연산]]의 것이다. 대상이 하나인 범주 $\mathscr{C}_M$은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이고, 반변 함자는 [[functor|함자]]의 것이며, $\mathbf{Set}_{\mathfrak{V}}$와 세쌍은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 자연 변환과 $\operatorname{Nat}(F, G)$는 [[natural-transformation|자연 변환]]의 것이고, $H_A$, $H_f$는 [[hom-functors|사상 집합 함자]]의 것이다. 이 항목에서 $(M, \ast)$는 모노이드이고 $e$는 그 항등원이며, $\mathfrak{V}$는 집합이다.

**오른쪽 작용.** $S$가 집합이고 $\rho : S \times M \to S$가 함수라 하자. $\rho(s, a)$를 $s \cdot a$로 쓴다. $\rho$가 $M$의 $S$ 위의 **오른쪽 작용**(right action)인 것은 정확히 모든 $s \in S$와 $a, b \in M$에서
$$
\begin{aligned}
&s \cdot e = s, \\
&s \cdot (a \ast b) = (s \cdot a) \cdot b
\end{aligned}
$$
일 때이다. $a \in M$이면 $s \in S$에서의 값이 $s \cdot a$인 함수 $S \to S$를 $r^{\rho}_a$로 쓴다.

**작용과 어울리는 함수.** $\rho$가 $M$의 $S$ 위의, $\sigma$가 $M$의 $T$ 위의 오른쪽 작용이고, 두 작용을 모두 $\cdot$으로 쓰자. 함수 $f : S \to T$가 **작용과 어울린다**는 것은 정확히 모든 $s \in S$와 $a \in M$에서 $f(s \cdot a) = f(s) \cdot a$일 때이다.

**오른쪽 정칙 작용.** $\rho_M(x, a) = x \ast a$로 정한 함수 $\rho_M : M \times M \to M$을 $M$의 **오른쪽 정칙 작용**(right regular action)이라 한다. $a \in M$이면 $x$에서의 값이 $a \ast x$인 함수 $M \to M$을 $L_a$로 쓰고, $A$를 집합 $M$으로 둔 [[monoid|모노이드]]의 (2)의 (iii)의 모노이드 $(\mathcal{F}, \circ)$에서 $a$를 $L_a$로 보내는 함수 $M \to \mathcal{F}$를 $\lambda_M$으로 쓴다.

다음이 성립한다.

1. (반변 함자는 오른쪽 작용)
   - (i) $S \subseteq \mathfrak{V}$이고 $\rho$가 $M$의 $S$ 위의 오른쪽 작용이면, $e$를 $S$로 보내는 함수와 $a$를 $(S, S, r^{\rho}_a)$로 보내는 함수의 순서쌍 $X_{\rho}$는 $\mathscr{C}_M$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자이다.
   - (ii) 거꾸로 $X$가 $\mathscr{C}_M$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자이면, $X = X_{\rho}$인 $S \subseteq \mathfrak{V}$와 $M$의 $S$ 위의 오른쪽 작용 $\rho$가 정확히 하나씩 있다. 곧 $S = X(e)$이고, $s \cdot a$는 $X(a)$의 셋째 성분의 $s$에서의 값이다.
2. (자연 변환은 작용과 어울리는 함수) $S, T \subseteq \mathfrak{V}$이고 $\rho$, $\sigma$가 $M$의 $S$, $T$ 위의 오른쪽 작용이라 하자. $\alpha \in \operatorname{Nat}(X_{\rho}, X_{\sigma})$이면 $\alpha_e = (S, T, f)$인 작용과 어울리는 함수 $f : S \to T$가 있다. 거꾸로 작용과 어울리는 함수 $f : S \to T$마다 $\alpha_e = (S, T, f)$인 $\alpha \in \operatorname{Nat}(X_{\rho}, X_{\sigma})$가 정확히 하나 있다. 따라서 $\alpha$를 $\alpha_e$의 셋째 성분으로 보내는 함수는 $\operatorname{Nat}(X_{\rho}, X_{\sigma})$에서 작용과 어울리는 함수 $S \to T$ 전체의 집합으로의 전단사이다.
3. (사상 집합 함자는 오른쪽 정칙 작용) $\rho_M$은 $M$의 $M$ 위의 오른쪽 작용이고, $\mathscr{C}_M$의 하나뿐인 대상 $e$에 대한 사상 집합 함자 $H_e$는 $\mathfrak{V} = M$으로 둔 $X_{\rho_M}$이다.
4. (모노이드의 요네다 보조정리) $\rho$가 $M$의 $S$ 위의 오른쪽 작용이고 $s \in S$라 하자.
   - (i) $M$ 위의 오른쪽 정칙 작용과 $\rho$에 대하여 작용과 어울리고 $f(e) = s$인 함수 $f : M \to S$가 정확히 하나 있다. 그것은 $a$에서의 값이 $s \cdot a$인 함수이다. 따라서 $f$를 $f(e)$로 보내는 함수는 작용과 어울리는 함수 $M \to S$ 전체의 집합에서 $S$로의 전단사이다.
   - (ii) $M \subseteq \mathfrak{V}$이고 $S \subseteq \mathfrak{V}$이면, (2)와 (3)의 짝으로 (i)의 전단사는 [[yoneda-lemma|요네다 보조정리]]의 (5)의 전단사 $\operatorname{Nat}(H_e, X_{\rho}) \to X_{\rho}(e) = S$와 같은 것이다. 곧 $\alpha \in \operatorname{Nat}(H_e, X_{\rho})$와 $\alpha_e = (M, S, f)$에서 $\alpha_e(1_e) = f(e)$이다.
5. (모노이드의 케일리 정리) 오른쪽 정칙 작용에 대하여 작용과 어울리는 함수 $M \to M$은 정확히 $L_a$ 꼴의 함수이고, $f = L_a$인 $a$는 $a = f(e)$ 하나뿐이다. $\lambda_M$은 모노이드 $(M, \ast)$에서 모노이드 $(\mathcal{F}, \circ)$로의 단사인 모노이드 준동형이다. 곧 $L_{a \ast b} = L_a \circ L_b$, $L_e = i_M$이고, $L_a = L_b$이면 $a = b$이다. 따라서 상 $\lambda_M(M)$은 합성에 대해 닫혀 있고 $(\lambda_M(M), \circ)$는 항등원이 $i_M$인 모노이드이며, $\lambda_M$의 값을 $\lambda_M(M)$으로 줄인 함수는 모노이드 동형사상이다. 곧 모든 모노이드는 어떤 집합 위의 함수들이 합성으로 이루는 모노이드와 동형이다.
6. (요네다 매장과 케일리 정리)
   - (i) $(M, \ast)$가 군이면 $L_a$와 $\lambda_M$은 [[cayley-theorem|케일리 정리]]의 $L_a$와 $\lambda$와 같은 값을 갖고, $\lambda_M(M) = \lambda(M)$이다.
   - (ii) $\mathfrak{U} = M$으로 둔 [[yoneda-embedding|요네다 매장]]에서 $a \in M = \mathscr{C}_M(e, e)$이면 $(H_a)_e = (M, M, L_a)$이다. 따라서 (2)와 (3)의 짝으로 [[yoneda-embedding|요네다 매장]]의 (2)의 (i)의 전단사 $\mathscr{C}_M(e, e) \to \operatorname{Nat}(H_e, H_e)$는 (5)의 $a$를 $L_a$로 보내는 전단사와 같은 것이다.
:::

:::english
Monoids, homomorphisms, $\mathscr{C}_M$, contravariant functors, $\mathbf{Set}_{\mathfrak{V}}$, natural transformations and $H_A$, $H_f$ are as on this site. Let $(M, \ast)$ be a monoid with identity $e$ and $\mathfrak{V}$ a set.

**Right actions.** A function $\rho : S \times M \to S$, written $\rho(s, a) = s \cdot a$, is a **right action** of $M$ on $S$ if $s \cdot e = s$ and $s \cdot (a \ast b) = (s \cdot a) \cdot b$ for all $s, a, b$. Write $r^{\rho}_a$ for the function $S \to S$ with value $s \cdot a$ at $s$. For right actions on $S$ and $T$, a function $f : S \to T$ is **compatible with the actions** if $f(s \cdot a) = f(s) \cdot a$. The **right regular action** is $\rho_M(x, a) = x \ast a$. Write $L_a$ for the function $M \to M$ with value $a \ast x$ at $x$, and $\lambda_M : M \to \mathcal{F}$ for the function sending $a$ to $L_a$, where $(\mathcal{F}, \circ)$ is the monoid of functions $M \to M$.

1. (Contravariant functors are right actions) (i) If $S \subseteq \mathfrak{V}$ and $\rho$ is a right action on $S$, sending $e$ to $S$ and $a$ to $(S, S, r^{\rho}_a)$ is a contravariant functor $X_{\rho}$ from $\mathscr{C}_M$ to $\mathbf{Set}_{\mathfrak{V}}$. (ii) Conversely every contravariant functor $X$ from $\mathscr{C}_M$ to $\mathbf{Set}_{\mathfrak{V}}$ is $X_{\rho}$ for exactly one $S \subseteq \mathfrak{V}$ and right action $\rho$ on $S$.
2. (Natural transformations are compatible functions) Sending $\alpha$ to the third entry of $\alpha_e$ is a bijection from $\operatorname{Nat}(X_{\rho}, X_{\sigma})$ to the set of compatible functions $S \to T$.
3. (The hom functor is the right regular action) $\rho_M$ is a right action of $M$ on $M$, and $H_e = X_{\rho_M}$ with $\mathfrak{V} = M$.
4. (Yoneda lemma for monoids) (i) For every right action on $S$ and $s \in S$ there is exactly one compatible $f : M \to S$ with $f(e) = s$, namely $f(a) = s \cdot a$; so sending $f$ to $f(e)$ is a bijection from compatible functions $M \to S$ to $S$. (ii) If $M, S \subseteq \mathfrak{V}$, this is the bijection $\operatorname{Nat}(H_e, X_{\rho}) \to S$ of the Yoneda lemma under (2) and (3).
5. (Cayley's theorem for monoids) The functions $M \to M$ compatible with the right regular action are exactly the $L_a$, with $a = f(e)$ unique. $\lambda_M$ is an injective monoid homomorphism into $(\mathcal{F}, \circ)$; hence $\lambda_M(M)$ is closed under composition, $(\lambda_M(M), \circ)$ is a monoid with identity $i_M$, and $M$ is isomorphic to it. Every monoid is isomorphic to a monoid of functions under composition.
6. (Yoneda embedding and Cayley) (i) If $M$ is a group, $L_a$ and $\lambda_M$ take the same values as $L_a$ and $\lambda$ in Cayley's theorem. (ii) In the Yoneda embedding with $\mathfrak{U} = M$, $(H_a)_e = (M, M, L_a)$ for $a \in M$, so the bijection $\mathscr{C}_M(e, e) \to \operatorname{Nat}(H_e, H_e)$ of the Yoneda embedding is the bijection sending $a$ to $L_a$ of (5).
:::

## 직관

대상이 하나뿐인 범주에서는 함자가 "어느 대상으로 보낼까"를 고를 여지가 없고, 하나뿐인 대상의 값인 집합 $S$와 사상마다의 함수 $S \to S$만 남습니다. 반변 함자는 합성의 순서를 뒤집으므로 $a$를 먼저 하고 $b$를 하는 것이 $a \ast b$가 되어, 원소를 오른쪽에서 곱해 나가는 오른쪽 작용이 됩니다((1)). 자연 변환은 성분이 하나뿐이고, 자연성 네모는 "작용한 뒤 옮기나 옮긴 뒤 작용하나 같다"는 조건이 됩니다((2)).

이 말로 옮기면 요네다 보조정리는 손으로 확인할 수 있는 사실입니다. $M$ 자신을 곱셈으로 움직이는 작용에서 다른 작용으로 가는, 작용과 어울리는 함수 $f$는 $f(a) = f(e \ast a) = f(e) \cdot a$이므로 $e$의 상 하나로 정해집니다((4)). 다른 작용 대신 $M$ 자신을 넣으면, 오른쪽 곱셈과 어울리는 함수는 왼쪽 곱셈 $L_a$뿐이고, $a$를 $L_a$로 보내는 것이 모노이드를 함수의 모노이드 안에 넣습니다((5)). 군에서는 이것이 케일리 정리이고((6)), 일반 범주에서는 요네다 매장이 같은 일을 합니다.

:::remark[(1)과 (2)의 증명]
**(1)의 (i).** [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (5)에 의해 $\operatorname{Ob}\mathscr{C}_M = \{e\}$, $\operatorname{Mor}\mathscr{C}_M = M$이고 합성은 $a \circ b = a \ast b$, $1_e = e$이다. $S \subseteq \mathfrak{V}$이므로 $S$는 $\mathbf{Set}_{\mathfrak{V}}$의 대상이고 $(S, S, r^{\rho}_a)$는 그 사상이다. [[functor|함자]]의 (6)의 세 조건을 본다. (i) $\operatorname{dom}$과 $\operatorname{cod}$는 모두 $S = X_{\rho}(e)$이다. (ii) $a, b \in M$이면 모든 $s \in S$에서
$$
\begin{aligned}
r^{\rho}_b(r^{\rho}_a(s)) &= (s \cdot a) \cdot b \\
&= s \cdot (a \ast b) = r^{\rho}_{a \ast b}(s)
\end{aligned}
$$
이므로 $r^{\rho}_b \circ r^{\rho}_a = r^{\rho}_{a \ast b}$이고, $\mathbf{Set}_{\mathfrak{V}}$의 합성은 셋째 성분의 합성이므로 $X_{\rho}(a \circ b) = X_{\rho}(b) \circ X_{\rho}(a)$이다. (iii) $r^{\rho}_e(s) = s \cdot e = s$이므로 $X_{\rho}(1_e) = (S, S, i_S) = 1_S$이다.

**(1)의 (ii).** $S = X(e)$로 둔다. [[functor|함자]]의 (6)의 (i)에 의해 $a \in M$이면 $X(a)$는 $\mathbf{Set}_{\mathfrak{V}}$의 $S$에서 $S$로의 사상이므로 $X(a) = (S, S, g_a)$인 함수 $g_a : S \to S$가 있다. $\rho(s, a) = g_a(s)$로 정한다. 같은 (6)의 (iii)에 의해 $g_e = i_S$이므로 $s \cdot e = s$이고, 같은 (6)의 (ii)에 의해 $(S, S, g_{a \ast b}) = X(a \circ b) = X(b) \circ X(a) = (S, S, g_b \circ g_a)$이므로 $s \cdot (a \ast b) = g_b(g_a(s)) = (s \cdot a) \cdot b$이다. 따라서 $\rho$는 오른쪽 작용이고 $r^{\rho}_a = g_a$이다. $X$와 $X_{\rho}$는 대상 $e$와 모든 사상 $a$에서 값이 같으므로 같은 두 함수의 순서쌍이다. $X = X_{\sigma}$이면 $S = X_{\sigma}(e)$가 $\sigma$의 집합이고 모든 $a$에서 $r^{\sigma}_a = g_a$이므로 $\sigma(s, a) = g_a(s) = \rho(s, a)$이다. 따라서 $\rho$는 하나뿐이다.

**(2).** 반변 함자는 [[opposite-and-product-category|반대 범주]] $\mathscr{C}_M^{\mathrm{op}}$ 위의 함자이고, $\mathscr{C}_M^{\mathrm{op}}(e, e) = \mathscr{C}_M(e, e) = M$이다. 따라서 (N1)은 $\alpha_e \in \mathbf{Set}_{\mathfrak{V}}(S, T)$, 곧 $\alpha_e = (S, T, f)$인 함수 $f : S \to T$가 있다는 것이고, (N2)는 모든 $a \in M$에서 $X_{\sigma}(a) \circ \alpha_e = \alpha_e \circ X_{\rho}(a)$, 곧 셋째 성분에서 $r^{\sigma}_a \circ f = f \circ r^{\rho}_a$이다. 이것을 $s \in S$에서 쓰면 $f(s) \cdot a = f(s \cdot a)$이다. 따라서 $\alpha$가 자연 변환인 것은 정확히 $\alpha_e$의 셋째 성분이 작용과 어울릴 때이다. 성분의 족 $\alpha$는 $\{e\}$ 위의 함수이므로 $\alpha_e$ 하나로 정해지고, $\alpha_e$는 셋째 성분 $f$ 하나로 정해진다. 따라서 $\alpha$를 $f$로 보내는 함수는 단사이고, 작용과 어울리는 $f$마다 $e$에서의 값이 $(S, T, f)$인 함수가 자연 변환이므로 전사이다.
:::

:::remark[(3)–(6)의 증명]
**(3).** [[monoid|모노이드]]의 정의에서 $x \ast e = x$이고 결합법칙에서 $x \ast (a \ast b) = (x \ast a) \ast b$이므로 $\rho_M$은 오른쪽 작용이다. [[hom-functors|사상 집합 함자]]의 정의에서 $H_e(e) = \mathscr{C}_M(e, e) = M$이고, $a \in \mathscr{C}_M(e, e)$에서 $H_e(a) = (M, M, - \circ a)$이며 $- \circ a$는 $q$를 $q \circ a = q \ast a = \rho_M(q, a)$로 보낸다. 곧 $- \circ a = r^{\rho_M}_a$이므로 $H_e = X_{\rho_M}$이다. [[hom-functors|사상 집합 함자]]의 (1)에 의해 $H_e$의 공역은 $\mathbf{Set}_{M}$이다.

**(4)의 (i).** $f : M \to S$가 작용과 어울리고 $f(e) = s$이면 모든 $a \in M$에서 $f(a) = f(e \ast a) = f(e) \cdot a = s \cdot a$이다. 따라서 그런 $f$는 많아야 하나이다. 거꾸로 $f(a) = s \cdot a$로 두면 $f(e) = s \cdot e = s$이고, $x, a \in M$에서 $f(x \ast a) = s \cdot (x \ast a) = (s \cdot x) \cdot a = f(x) \cdot a$이므로 $f$는 작용과 어울린다. 마지막 문장은 앞의 두 문장이 말하는 것이다.

**(4)의 (ii).** $M \subseteq \mathfrak{V}$이므로 [[hom-functors|사상 집합 함자]]의 (5)의 (i)에 의해 $H_e$는 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자로도 같은 순서쌍이고, (3)에 의해 그것은 $\mathfrak{V}$에 대한 $X_{\rho_M}$이다. $\alpha \in \operatorname{Nat}(H_e, X_{\rho})$이면 (2)에 의해 $\alpha_e = (M, S, f)$이고 $f$는 작용과 어울린다. $1_e = e$이므로 $\alpha_e(1_e) = f(e)$이다. 따라서 [[yoneda-lemma|요네다 보조정리]]의 (5)의 함수는 (2)의 전단사 다음에 (i)의 $f$를 $f(e)$로 보내는 함수를 합성한 것이다.

**(5).** (4)의 (i)을 $S = M$, $\rho = \rho_M$에 쓰면, 작용과 어울리는 함수 $f : M \to M$은 $f(e) = a$로 둘 때 $x$에서의 값이 $a \cdot x = a \ast x$인 함수, 곧 $L_a$이고, 거꾸로 $L_a$는 작용과 어울리며 $L_a(e) = a$이다. $f = L_a = L_b$이면 $a = L_a(e) = L_b(e) = b$이므로 $a$는 하나뿐이고 $\lambda_M$은 단사이다. 결합법칙에 의해 $L_{a \ast b}(x) = (a \ast b) \ast x = a \ast (b \ast x) = L_a(L_b(x))$이고, $L_e(x) = e \ast x = x$이므로 $L_{a \ast b} = L_a \circ L_b$, $L_e = i_M$이다. 따라서 $\lambda_M$은 모노이드 준동형이다. $L_a, L_b \in \lambda_M(M)$이면 $L_a \circ L_b = L_{a \ast b} \in \lambda_M(M)$이므로 상은 합성에 대해 닫혀 있고, 제한한 연산은 결합법칙을 만족하며 $i_M = L_e \in \lambda_M(M)$이 항등원이다. $\lambda_M$의 값을 상으로 줄인 함수는 단사이고 전사이며 위의 두 등식을 만족하므로 모노이드 동형사상이다.

**(6)의 (i).** [[monoid|모노이드]]의 (1)에 의해 군 $(M, \ast)$는 모노이드이고 두 항등원이 같다. [[cayley-theorem|케일리 정리]]의 $L_a$는 $x$에서의 값이 $ax = a \ast x$인 함수이므로 이 항목의 $L_a$와 같은 값을 갖고, 따라서 $\lambda(a) = L_a = \lambda_M(a)$이다. 두 함수의 공역은 $S_M$과 $\mathcal{F}$로 다르지만 상은 같다.

**(6)의 (ii).** $\mathfrak{U} = M = \operatorname{Mor}\mathscr{C}_M$이다. [[hom-functors|사상 집합 함자]]의 정의에서 $(H_a)_e = (\mathscr{C}_M(e, e), \mathscr{C}_M(e, e), a \circ -)$이고 $a \circ -$는 $q$를 $a \circ q = a \ast q$로 보내므로 $(H_a)_e = (M, M, L_a)$이다. (3)에 의해 $H_e = X_{\rho_M}$이므로 (2)의 전단사는 $H_a$를 $L_a$로 보낸다. 따라서 [[yoneda-embedding|요네다 매장]]의 (2)의 (i)의 전단사($a$를 $H_a$로 보낸다) 다음에 (2)의 전단사를 합성하면 $a$를 $L_a$로 보내는 함수이다.
:::

## 예시와 반례

:::example[음이 아닌 정수의 덧셈 모노이드가 정수 위에 더하기로 작용할 때]
$M = (\mathbb{Z}_{\geq 0}, +)$([[monoid|모노이드]]의 (2)의 (i))이고 항등원은 $0$입니다. $S = \mathbb{Z}$ 위에 $s \cdot n = s + n$으로 두면 $s + 0 = s$, $s + (m + n) = (s + m) + n$이므로 오른쪽 작용입니다. (4)의 (i)에 의해 $0$을 $5$로 보내는 작용과 어울리는 함수 $f : \mathbb{Z}_{\geq 0} \to \mathbb{Z}$는 $f(n) = 5 + n$ 하나뿐입니다. 실제로 $f(n) = f(0 + n) = f(0) + n$입니다. 같은 모노이드에서 (5)의 $L_a$는 $x$를 $a + x$로 보내는 함수이고, 오른쪽 정칙 작용과 어울리는 함수 $\mathbb{Z}_{\geq 0} \to \mathbb{Z}_{\geq 0}$은 이 꼴뿐입니다. 예를 들어 $x$를 $2x$로 보내는 함수 $g$는 $g(0) = 0$이므로, 작용과 어울린다면 (5)에 의해 $L_0$, 곧 항등함수여야 하는데 $g(1) = 2$이므로 그렇지 않습니다. 실제로 $g(0 + 1) = 2$이고 $g(0) + 1 = 1$입니다.
:::

:::counterexample[오른쪽 곱은 오른쪽 정칙 작용과 어울리지 않을 수 있다]
$A = \{0, 1\}$ 위의 함수 전체의 모노이드 $(\mathcal{F}, \circ)$([[monoid|모노이드]]의 (2)의 (iii))를 $M$으로 둡니다. 값이 늘 $0$인 함수를 $c_0$, 늘 $1$인 함수를 $c_1$, $0$과 $1$을 바꾸는 함수를 $\tau$로 씁니다. $b = c_0$이고, $x$에서의 값이 $x \circ b$인 함수 $M \to M$을 $R$로 두면, $R$이 작용과 어울리려면 모든 $x, a$에서 $x \circ a \circ c_0 = x \circ c_0 \circ a$여야 합니다. $x = i_A$, $a = \tau$에서 왼쪽은 $\tau \circ c_0 = c_1$이고 오른쪽은 $c_0 \circ \tau = c_0$이어서 다릅니다. 따라서 $R$은 작용과 어울리지 않고, (5)에 의해 $L$ 꼴이 아닙니다. 연산이 교환법칙을 만족하는 모노이드에서는 $x \ast b = b \ast x$이므로 오른쪽 곱 $R$이 $L_b$와 같아 작용과 어울립니다.
:::

## 확인 질문

:::check[M 이 원소 하나인 모노이드이면 M 의 S 위의 오른쪽 작용은 몇 개인가?]
$M = \{e\}$이면 $S \times M$의 원소는 $(s, e)$뿐이고 $s \cdot e = s$여야 하므로 작용은 많아야 하나입니다. 그 함수는 둘째 등식 $s \cdot (e \ast e) = (s \cdot e) \cdot e$도 만족하므로 정확히 하나입니다($S = \emptyset$이어도 그렇습니다). 이때 모든 함수 $S \to T$가 작용과 어울리므로, (1)과 (2)에 의해 $\mathscr{C}_M$ 위의 반변 함자는 집합과, 자연 변환은 함수와 짝지어집니다.
:::

:::check[(4)의 (i)에서 S = ∅ 이면 작용과 어울리는 함수 M → S 는 몇 개인가?]
$e \in M$이므로 $M$은 공집합이 아니고, 공집합으로 가는 함수 $M \to \emptyset$은 없습니다. 따라서 $0$개입니다. (4)의 (i)의 전단사의 공역 $S$도 원소가 $0$개이므로 어긋나지 않습니다.
:::

:::check[M 이 군이 아닌 모노이드이면 (5)의 L_a 는 모두 전단사인가?]
그렇지 않습니다. $(\mathbb{Z}_{\geq 0}, +)$에서 $L_1$은 $x$를 $x + 1$로 보내므로 $0$이 값이 되지 않아 전사가 아닙니다. 그래서 (5)는 대칭군이 아닌 함수 전체의 모노이드 $(\mathcal{F}, \circ)$ 안으로 넣습니다. 군에서는 $L_a$가 모두 전단사이고 (6)의 (i)처럼 [[cayley-theorem|케일리 정리]]와 같아집니다.
:::
