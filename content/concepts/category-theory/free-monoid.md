---
title: 자유 모노이드
title_en: Free Monoid
aliases: [기호열의 모노이드, 자유 모노이드의 보편 성질, 모노이드의 망각 함자의 왼쪽 수반, free monoid, universal property of the free monoid, monoid of strings]
kind: theorem
field: category-theory
msc: ["18A40", "20M05"]
level: undergrad
summary: 집합 X 위의 기호열 전체 X* 는 이어 붙이기로 모노이드가 되고, X 에서 모노이드 M 으로의 함수는 모두 X* 에서 M 으로의 모노이드 준동형 하나로 정확히 한 가지 방법으로 늘어난다. 그래서 모노이드 준동형 X* → M 과 함수 X → M 이 자연스럽게 짝지어진다. 𝔘 의 부분집합마다 X* 와 동형인 모노이드가 𝔘 안에 주어지면 모노이드의 망각 함자는 왼쪽 수반 함자를 갖고, 0 이상인 정수의 집합에서는 기호열의 부호가 그런 모노이드를 준다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, power-set, finite-set, image-of-finite-set, number-of-functions, number-of-elements-is-unique, binary-operation, monoid, string-of-symbols, code-of-finite-sequence, category, categories-of-structures, functor, examples-of-functors, natural-transformation, adjunction, unit-counit-and-triangle-identities, comma-category, adjunction-from-universal-arrows, units-of-a-monoid]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Examples 1.2.4, pp.19–20 (bct.txt:945–1017). 2.1절 Definition and examples, Example 2.1.3 첫머리, p.43 (bct.txt:2066–2072)
    checked: original
    note: "출처 Examples 1.2.4 는 자유 함자의 예로 자유군, 자유 가환환, 자유 벡터공간을 들고, Example 2.1.3 첫머리는 'Forgetful functors between categories of algebraic structures usually have left adjoints' 라는 일반 서술을 한다. 출처에는 자유 모노이드가 나오지 않는다('free monoid', 'string', 'concatenat', 'monoid' 로 책 전체를 찾았다. 'words' 는 Examples 1.2.4(a)에서 자유군의 원소를 'formal expressions or words' 라 부르는 곳에 나오고, 거기서 두 낱말의 곱을 'just write one followed by the other' 라 하는 것은 이 항목의 이어 붙이기와 같은 발상이다). 이 항목은 기호열과 이어 붙이기를 수리논리 입문의 '기호열' 항목의 정의로 쓰고, 보편 성질(2), 알파벳 사이의 준동형(3), 자연 전단사(4), 증인 꼴의 수반(5), 구조 옮기기(6)의 증명을 이 사이트가 썼다. 예시 '0 이상인 정수 안의 자유 모노이드'의 부호는 계산 가능성과 불완전성 정리의 '유한열의 부호' 항목의 것이다. 출처의 수반 Set ⇄ Mon 을 𝐌𝐨𝐧_𝔘 ⇄ 𝐒𝐞𝐭_𝔘 로 바꾸면 X* 가 𝔘 의 부분집합이 아닐 수 있어서, (5)는 𝔘 안의 동형인 모노이드가 주어진다는 가정을 둔다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
기호열, $X^*$, 길이 $\operatorname{len}$, 빈 기호열, $\langle a \rangle$, 이어 붙이기 $\frown$은 [[string-of-symbols|기호열]]의 것이고, **이 항목에서 $\varepsilon$은 빈 기호열이다**(쌍대단위를 쓰지 않는다). 모노이드, 모노이드 준동형과 동형사상, 항등원 $e_M$은 [[monoid|모노이드]]의 것이고, $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. 범주, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, 세쌍 $(S, T, f)$는 [[category|범주]]와 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 망각 함자는 [[examples-of-functors|함자의 예]]의 (2)의 것이다. 보편 화살은 [[comma-category|쉼표 범주]]의 것이고, 수반, $F \dashv G$, 단위는 [[adjunction|수반 함자]]와 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이며, 보편 화살의 증인은 [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 것이다.

아래에서 $X$, $Y$는 집합이다. $a \in X$에서의 값이 $\langle a \rangle$인 함수 $X \to X^*$를 $\iota_X$로 쓴다. 함수 $h : X \to Y$와 $s \in X^*$에 대하여 $h \circ s$는 $Y^*$의 원소이고(아래 (3)), $s$에서의 값이 $h \circ s$인 함수 $X^* \to Y^*$를 $h_\sharp$로 쓴다. 모노이드 $A$에서 모노이드 $M$으로의 모노이드 준동형 전체의 집합을 $\operatorname{MonHom}(A, M)$으로 쓴다.

다음이 성립한다.

1. (기호열의 모노이드) $\frown$은 $X^*$ 위의 이항연산이고 $(X^*, \frown)$은 항등원이 $\varepsilon$인 모노이드이다. $\iota_X$는 단사이다. 이 모노이드를 $X$ 위의 **자유 모노이드**(free monoid)라 한다.
2. (보편 성질) $(M, \ast)$가 모노이드이고 $w : X \to M$이 함수이면, $f \circ \iota_X = w$인 모노이드 준동형 $f : X^* \to M$이 정확히 하나 있다. 그것은
   $$
   \begin{gathered}
   f(\varepsilon) = e_M, \\
   f(s \frown \langle a \rangle) = f(s) \ast w(a) \\
   (s \in X^*,\ a \in X)
   \end{gathered}
   $$
   를 만족하는 하나뿐인 함수 $f : X^* \to M$이다.
3. (알파벳 사이의 준동형) $h : X \to Y$가 함수이면 $h \circ s \in Y^*$이고 $\operatorname{len}(h \circ s) = \operatorname{len}(s)$이다. $h_\sharp$는 $h_\sharp \circ \iota_X = \iota_Y \circ h$인 하나뿐인 모노이드 준동형 $X^* \to Y^*$이다. $(i_X)_\sharp$는 $X^*$ 위의 항등함수이고, $k : Y \to Z$가 함수이면 $(k \circ h)_\sharp = k_\sharp \circ h_\sharp$이다.
4. (자연 전단사) 모노이드 $M$에 대하여 $f \in \operatorname{MonHom}(X^*, M)$에서의 값이 $f \circ \iota_X$인 함수
   $$
   \begin{aligned}
   \Phi_{X,M} :\ &\operatorname{MonHom}(X^*, M) \\
   &\to M^X
   \end{aligned}
   $$
   는 전단사이다. 또 $h : X' \to X$가 함수이고 $q : M \to M'$이 모노이드 준동형이면, 모든 $f \in \operatorname{MonHom}(X^*, M)$에서
   $$
   \begin{aligned}
   &\Phi_{X',M'}(q \circ f \circ h_\sharp) \\
   &\quad = q \circ \Phi_{X,M}(f) \circ h
   \end{aligned}
   $$
   이다.
5. ($\mathfrak{U}$ 안의 동형인 모노이드가 주어지면) $\mathfrak{U}$가 집합이고 $U : \mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. 함수 $F_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Mon}_{\mathfrak{U}}$와, 정의역이 $\mathscr{P}(\mathfrak{U})$이고 $X$에서의 값 $\theta_X$가 모노이드 동형사상 $X^* \to F_0(X)$인 함수 $\theta$가 주어졌다고 하자. $X \subseteq \mathfrak{U}$에서의 값이 $(X, U(F_0(X)), \theta_X \circ \iota_X)$인 함수를 $\eta$로 쓰면 다음이 성립한다.
   - (i) $(F_0, \eta)$는 $U$의 보편 화살의 증인이다.
   - (ii) 사상 $(X, X', k)$를 $(F_0(X), F_0(X'), \theta_{X'} \circ k_\sharp \circ \theta_X^{-1})$로 보내는 함수를 $F_{\mathrm{Mor}}$로 쓰면 $F = (F_0, F_{\mathrm{Mor}})$는 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$이고, 단위가 $\eta$인 $F$와 $U$ 사이의 수반이 정확히 하나 있다. 따라서 $U$는 왼쪽 수반 함자를 갖는다.
6. (구조 옮기기) $S$가 집합이고 $c : X^* \to S$가 전단사이면, $m, m' \in S$에서 $m \star m' = c(c^{-1}(m) \frown c^{-1}(m'))$로 정한 $\star$로 $(S, \star)$는 항등원이 $c(\varepsilon)$인 모노이드이고 $c$는 모노이드 동형사상 $X^* \to S$이다.
:::

:::english
Let $X$, $Y$ be sets; in this entry $\varepsilon$ is the empty string. Let $\iota_X : X \to X^*$ have value $\langle a \rangle$ at $a$; for a function $h : X \to Y$ let $h_\sharp : X^* \to Y^*$ have value $h \circ s$ at $s$; and let $\operatorname{MonHom}(A, M)$ be the set of monoid homomorphisms from $A$ to $M$. (1) $\frown$ is a binary operation on $X^*$, $(X^*, \frown)$ is a monoid with identity $\varepsilon$ — the free monoid on $X$ — and $\iota_X$ is injective. (2) If $(M, \ast)$ is a monoid and $w : X \to M$ is a function, there is exactly one monoid homomorphism $f : X^* \to M$ with $f \circ \iota_X = w$; it is the unique function with $f(\varepsilon) = e_M$ and $f(s \frown \langle a \rangle) = f(s) \ast w(a)$. (3) For $h : X \to Y$, $h \circ s \in Y^*$ has the same length as $s$; $h_\sharp$ is the unique monoid homomorphism with $h_\sharp \circ \iota_X = \iota_Y \circ h$; $(i_X)_\sharp$ is the identity, and $(k \circ h)_\sharp = k_\sharp \circ h_\sharp$. (4) The function $\Phi_{X,M} : \operatorname{MonHom}(X^*, M) \to M^X$ with value $f \circ \iota_X$ at $f$ is a bijection, and $\Phi_{X',M'}(q \circ f \circ h_\sharp) = q \circ \Phi_{X,M}(f) \circ h$ for every function $h : X' \to X$ and monoid homomorphism $q : M \to M'$. (5) Let $\mathfrak{U}$ be a set and $U : \mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$ the forgetful functor. Suppose given a function $F_0 : \mathscr{P}(\mathfrak{U}) \to \operatorname{Ob}\mathbf{Mon}_{\mathfrak{U}}$ and a function $\theta$ on $\mathscr{P}(\mathfrak{U})$ whose value $\theta_X$ is a monoid isomorphism $X^* \to F_0(X)$. With $\eta_X = (X, U(F_0(X)), \theta_X \circ \iota_X)$: (i) $(F_0, \eta)$ is a witness of universal arrows for $U$; (ii) sending $(X, X', k)$ to $(F_0(X), F_0(X'), \theta_{X'} \circ k_\sharp \circ \theta_X^{-1})$ makes $F = (F_0, F_{\mathrm{Mor}})$ a functor $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Mon}_{\mathfrak{U}}$, and there is exactly one adjunction between $F$ and $U$ with unit $\eta$; hence $U$ has a left adjoint. (6) If $c : X^* \to S$ is a bijection, then $m \star m' = c(c^{-1}(m) \frown c^{-1}(m'))$ makes $(S, \star)$ a monoid with identity $c(\varepsilon)$, and $c$ is a monoid isomorphism.
:::

## 직관

$X$를 글자의 모음으로 보면 $X^*$는 그 글자로 쓸 수 있는 모든 낱말이고, 곱은 두 낱말을 이어 쓰는 것입니다. 이 모노이드에는 결합법칙과 항등원이 요구하는 것 말고는 아무 등식도 없습니다. 그래서 글자 하나하나를 어느 모노이드의 원소로 보낼지만 정하면, 낱말 $\langle a_1, \dots, a_n \rangle$은 그 원소들을 차례로 곱한 것으로 보내야 하고, 또 그렇게 보내도 아무 등식도 깨지지 않습니다. 이것이 (2)입니다.

(4)는 (2)를 수반의 말로 옮긴 것입니다. 다만 수반 함자 항목의 수반은 범주 $\mathbf{Mon}_{\mathfrak{U}}$와 $\mathbf{Set}_{\mathfrak{U}}$ 사이의 것이고, $X^*$는 $\mathbb{Z} \times X$의 부분집합들의 집합이어서 $\mathfrak{U}$의 부분집합이라는 보장이 없습니다. 그래서 (5)는 "$X^*$와 똑같이 생긴 모노이드가 $\mathfrak{U}$ 안에 주어지면"이라는 꼴로 수반을 얻습니다.

## 증명

:::idea
(1)과 (3)은 기호열 항목의 이어 붙이기 성질을 그대로 읽습니다. (2)의 존재는 기호열에 대한 재귀로 $f$를 정하고, 준동형이라는 것을 뒤 인자의 길이에 대한 귀납으로 보입니다. 유일성은 준동형이면 같은 재귀식을 만족한다는 것에서 나옵니다. (4)는 (2)를 다시 쓴 것이고, (5)는 보편 화살을 동형사상으로 옮겨 7단원의 증인 정리에 넣습니다.
:::

:::proof
**(1)** [[string-of-symbols|기호열]]의 (3)에 의해 $s, t \in X^*$이면 $s \frown t \in X^*$이므로 $\frown$은 $X^*$ 위의 이항연산이고, 같은 항목의 (3)의 (iii)이 결합법칙, (ii)가 $\varepsilon$이 항등원이라는 것이다. $\langle a \rangle = \langle b \rangle$이면 기호열의 (2)에 의해 $a = b$이므로 $\iota_X$는 단사이다.

**(2)** 존재: 기호열의 (7)을 $Y = M$, $e = e_M$, $G(m, a) = m \ast w(a)$에 쓰면 두 재귀식을 만족하는 함수 $f : X^* \to M$이 정확히 하나 있다. 기호열의 (3)의 (ii)에 의해 $\langle a \rangle = \varepsilon \frown \langle a \rangle$이므로 $f(\langle a \rangle) = e_M \ast w(a) = w(a)$, 곧 $f \circ \iota_X = w$이다. $f(\varepsilon) = e_M$이므로, 남은 것은 모든 $s, t \in X^*$에서 $f(s \frown t) = f(s) \ast f(t)$라는 것이다. $s$를 고정하고 $\operatorname{len}(t)$에 대한 귀납법으로 보인다(기호열의 (7)). $\operatorname{len}(t) = 0$이면 기호열의 (1)에 의해 $t = \varepsilon$이고 $f(s \frown \varepsilon) = f(s) = f(s) \ast e_M = f(s) \ast f(\varepsilon)$이다. $\operatorname{len}(t) = n \ge 1$이고 길이가 $n - 1$인 모든 기호열에서 등식이 성립한다고 하자. 기호열의 (4)의 (i)에 의해 $t = t' \frown \langle a \rangle$인 $t' \in X^*$와 $a \in X$가 있고, (3)의 (i)에 의해 $\operatorname{len}(t') = n - 1$이다. 결합법칙과 재귀식, 귀납 가정에서
$$
\begin{aligned}
f(s \frown t) &= f((s \frown t') \frown \langle a \rangle) \\
&= f(s \frown t') \ast w(a) \\
&= f(s) \ast f(t') \ast w(a) \\
&= f(s) \ast f(t)
\end{aligned}
$$
이다. 따라서 $f$는 모노이드 준동형이다.

유일성: $g : X^* \to M$이 모노이드 준동형이고 $g \circ \iota_X = w$이면 $g(\varepsilon) = e_M$이고 $g(s \frown \langle a \rangle) = g(s) \ast g(\langle a \rangle) = g(s) \ast w(a)$이다. 곧 $g$도 두 재귀식을 만족하므로 기호열의 (7)의 유일성에 의해 $g = f$이다.

**(3)** $s$의 정의역이 $\{1, \dots, n\}$이면 $h \circ s$는 $\{1, \dots, n\}$에서 $Y$로의 함수이므로 $Y$ 위의 길이 $n$인 기호열이다. $s, t \in X^*$이고 $n = \operatorname{len}(s)$, $m = \operatorname{len}(t)$이면 $h \circ (s \frown t)$와 $(h \circ s) \frown (h \circ t)$는 둘 다 길이 $n + m$이고, $i \le n$에서 값이 $h(s(i))$, $n < i \le n + m$에서 값이 $h(t(i - n))$이므로 기호열의 (1)에 의해 같다. 또 $h \circ \varepsilon = \varepsilon$이므로 $h_\sharp$는 모노이드 준동형이고, $h \circ \langle a \rangle = \langle h(a) \rangle$이므로 $h_\sharp \circ \iota_X = \iota_Y \circ h$이다. 유일성은 (2)를 $M = Y^*$, $w = \iota_Y \circ h$에 쓴 것이다. $i_X \circ s = s$이므로 $(i_X)_\sharp$는 항등함수이고, $(k \circ h) \circ s = k \circ (h \circ s)$이므로 $(k \circ h)_\sharp = k_\sharp \circ h_\sharp$이다.

**(4)** (2)는 모든 $w \in M^X$에서 $\Phi_{X,M}(f) = w$인 $f$가 정확히 하나 있다는 말이므로 $\Phi_{X,M}$은 전단사이다. [[monoid|모노이드]]의 (3)에 의해 $q \circ f \circ h_\sharp$는 $X'^*$에서 $M'$으로의 모노이드 준동형이고, (3)에서
$$
\begin{aligned}
&(q \circ f \circ h_\sharp) \circ \iota_{X'} \\
&\quad = q \circ f \circ \iota_X \circ h \\
&\quad = q \circ \Phi_{X,M}(f) \circ h
\end{aligned}
$$
이다.

**(5)** (i) $X \subseteq \mathfrak{U}$이면 $U(F_0(X))$는 $F_0(X)$의 바탕 집합이므로 $\eta_X \in \mathbf{Set}_{\mathfrak{U}}(X, U(F_0(X)))$이다. [[comma-category|쉼표 범주]]의 보편 화살의 정의대로, $M$이 $\mathbf{Mon}_{\mathfrak{U}}$의 대상이고 $(X, U(M), w) \in \mathbf{Set}_{\mathfrak{U}}(X, U(M))$일 때 $U(q) \circ \eta_X = (X, U(M), w)$인 $q \in \mathbf{Mon}_{\mathfrak{U}}(F_0(X), M)$이 정확히 하나 있음을 보이면 된다. $q = (F_0(X), M, g)$이면 [[examples-of-functors|함자의 예]]의 (2)와 합성의 정의에 의해 $U(q) \circ \eta_X = (X, U(M), g \circ \theta_X \circ \iota_X)$이므로, 보일 것은 $g \circ \theta_X \circ \iota_X = w$인 모노이드 준동형 $g : F_0(X) \to M$이 정확히 하나라는 것이다. (2)의 하나뿐인 $f$에 대해 $g = f \circ \theta_X^{-1}$은 모노이드 준동형이고([[monoid|모노이드]]의 (3), (4)) 이 등식을 만족한다. 거꾸로 $g$가 그런 준동형이면 $g \circ \theta_X$는 $(g \circ \theta_X) \circ \iota_X = w$인 모노이드 준동형이므로 (2)의 유일성에 의해 $g \circ \theta_X = f$, 곧 $g = f \circ \theta_X^{-1}$이다.

(ii) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (3)에 의해, 사상 $p = (X, X', k)$마다 $U(q) \circ \eta_X = \eta_{X'} \circ p$인 $q \in \mathbf{Mon}_{\mathfrak{U}}(F_0(X), F_0(X'))$을 값으로 하는 함수와 $F_0$의 순서쌍이 함자이고, 단위가 $\eta$인 수반이 정확히 하나 있다. 남은 것은 그 $q$가 $(F_0(X), F_0(X'), \theta_{X'} \circ k_\sharp \circ \theta_X^{-1})$이라는 것이다. 이 함수는 모노이드 준동형의 합성이므로 모노이드 준동형이고, (3)에서
$$
\begin{aligned}
&\theta_{X'} \circ k_\sharp \circ \theta_X^{-1} \circ \theta_X \circ \iota_X \\
&\quad = \theta_{X'} \circ k_\sharp \circ \iota_X \\
&\quad = \theta_{X'} \circ \iota_{X'} \circ k
\end{aligned}
$$
이므로 $U(q) \circ \eta_X = \eta_{X'} \circ p$를 만족한다. 그런 $q$는 하나뿐이므로 그것이다.

**(6)** $c$가 전단사이므로 $\star$는 $S$ 위의 이항연산이고 $c^{-1}(m \star m') = c^{-1}(m) \frown c^{-1}(m')$이다. 그래서 $(m \star m') \star m''$과 $m \star (m' \star m'')$은 각각 $c((c^{-1}(m) \frown c^{-1}(m')) \frown c^{-1}(m''))$과 $c(c^{-1}(m) \frown (c^{-1}(m') \frown c^{-1}(m'')))$이고, (1)의 결합법칙에 의해 같다. $c(\varepsilon) \star m = c(\varepsilon \frown c^{-1}(m)) = c(c^{-1}(m)) = m$이고 같은 방법으로 $m \star c(\varepsilon) = m$이다. $s, t \in X^*$이면 $c(s) \star c(t) = c(s \frown t)$이므로 $c$는 모노이드 준동형이고, 전단사이므로 모노이드 동형사상이다.
:::

## 예시와 반례

:::example[빈 알파벳 위의 자유 모노이드]
$X = \emptyset$이면 $\emptyset$에서 $\emptyset$으로의 함수가 아닌 기호열, 곧 길이가 $1$ 이상인 기호열은 없으므로 $\emptyset^* = \{\varepsilon\}$이고, 자유 모노이드는 원소가 $\varepsilon$ 하나인 모노이드입니다. (2)는 이 경우 모든 모노이드 $M$에 대해 모노이드 준동형 $\{\varepsilon\} \to M$이 정확히 하나, 곧 $\varepsilon$을 $e_M$으로 보내는 것뿐이라는 말이 됩니다. $M^{\emptyset}$은 빈 함수 하나만 원소로 가지므로 (4)의 $\Phi_{\emptyset,M}$은 원소가 하나인 두 집합 사이의 전단사입니다.
:::

:::example[0 이상인 정수 안의 자유 모노이드]
$\mathfrak{U} = \mathbb{Z}_{\ge 0}$이면 (5)의 가정을 식으로 채울 수 있습니다. $X \subseteq \mathbb{Z}_{\ge 0}$이면 [[string-of-symbols|기호열]]의 (9)에 의해 $X^* \subseteq (\mathbb{Z}_{\ge 0})^*$입니다. [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 부호 $\operatorname{code} : (\mathbb{Z}_{\ge 0})^* \to \mathbb{Z}_{\ge 0}$은 전단사이므로, 그것을 $X^*$로 제한한 함수 $c_X$는 $X^*$에서 그 상 $S_X = \operatorname{code}(X^*) \subseteq \mathbb{Z}_{\ge 0}$으로의 전단사입니다. (6)에 의해 $S_X$는 $c_X$로 옮긴 연산 $\star_X$로 모노이드가 되고 $c_X$는 동형사상입니다. $F_0(X) = (S_X, \star_X)$, $\theta_X = c_X$로 두면 둘 다 $X$에서 식으로 정해진 함수이므로 고르는 것 없이 (5)의 가정이 채워지고, 망각 함자 $\mathbf{Mon}_{\mathbb{Z}_{\ge 0}} \to \mathbf{Set}_{\mathbb{Z}_{\ge 0}}$은 왼쪽 수반 함자를 갖습니다.

예를 들어 $X = \emptyset$이면 $S_\emptyset = \{\operatorname{code}(\varepsilon)\} = \{0\}$이고, $X = \{0\}$이면 $S_{\{0\}}$은 $0$만 늘어놓은 기호열들의 부호 전체입니다. 이 경우 $\star_X$로 계산한 곱은 두 부호가 나타내는 기호열을 이어 붙인 것의 부호입니다.
:::

:::counterexample[자유 모노이드와 동형이 아닌 왼쪽 수반]
(5)의 가정은 왼쪽 수반 함자가 있기 위해 꼭 필요한 것은 아닙니다. $\mathfrak{U} = \{u\}$라 합시다. $\mathbf{Set}_{\mathfrak{U}}$의 대상은 $\emptyset$과 $\{u\}$이고, [[monoid|모노이드]]의 (2)의 (v)에 의해 공집합은 모노이드가 아니므로 $\mathbf{Mon}_{\mathfrak{U}}$의 대상은 하나뿐인 연산으로 만든 모노이드 $T = (\{u\}, \ast)$ 하나이고 사상도 $1_T$ 하나입니다. $F$를 두 대상을 모두 $T$로, 모든 사상을 $1_T$로 보내는 함자라 하면, $X \in \{\emptyset, \{u\}\}$에서 $\mathbf{Mon}_{\mathfrak{U}}(F(X), T) = \{1_T\}$이고 $\mathbf{Set}_{\mathfrak{U}}(X, \{u\})$도 원소가 하나입니다. 원소가 하나인 집합 사이의 함수는 하나뿐이고 전단사이며, 두 자연성 식은 양쪽이 같은 사상 집합의 원소이므로 저절로 성립합니다. 그래서 $F \dashv U$입니다.

그러나 $F(\{u\}) = T$는 원소가 하나인데 $\{u\}^*$에는 $\langle u \rangle$, $\langle u, u \rangle$처럼 길이가 다른, 따라서 서로 다른 원소가 둘 이상 있으므로 둘 사이에 전단사가 없고, $T$는 $\{u\}$ 위의 자유 모노이드와 동형이 아닙니다. $\mathfrak{U}$가 작으면 $\mathbf{Mon}_{\mathfrak{U}}$의 모노이드가 적어서, 보편 성질이 "$\mathfrak{U}$ 안의 모노이드에 대해서만" 요구되기 때문입니다.
:::

:::counterexample[원소가 둘인 𝔘 에서는 왼쪽 수반이 없다]
$0$과 $1$이 서로 다른 두 대상이고 $\mathfrak{U} = \{0, 1\}$이라 합시다(원소가 둘인 집합은 원소의 이름만 바꾸면 모두 이 꼴입니다). $N = \{0, 1\}$ 위에서 $a \ast b$를 $a = b = 1$일 때 $1$, 아니면 $0$으로 정하면 $(N, \ast)$는 항등원이 $1$인 모노이드입니다([[units-of-a-monoid|모노이드의 가역원 군]]의 반례 '두 준동형이 같은 가역원 사상을 주는 모노이드'). 망각 함자 $U : \mathbf{Mon}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$가 왼쪽 수반 함자 $F$를 갖는다고 하고 $\varphi$를 수반이라 합시다. 그러면 $\varphi_{\{0,1\},N}$은 $\mathbf{Mon}_{\mathfrak{U}}(F(\{0,1\}), N)$에서 $\mathbf{Set}_{\mathfrak{U}}(\{0, 1\}, N)$으로의 전단사입니다.

오른쪽 집합은 [[number-of-functions|함수의 개수]]의 (3)에 의해 원소가 $2^2 = 4$개입니다. 왼쪽을 셉시다. $P = F(\{0,1\})$의 바탕 집합은 $\{0, 1\}$의 부분집합이고 모노이드이므로 공집합이 아니어서 원소가 하나이거나 둘입니다. 모노이드 준동형 $g : P \to N$은 $g(e_P) = 1$이어야 하므로, $P = \{e_P\}$이면 $g$는 하나뿐이고, $P = \{e_P, x\}$이면 $g$는 $g(x) \in \{0, 1\}$로 정해져 많아야 둘입니다. 어느 경우든 왼쪽 집합의 원소는 많아야 $2$개여서, [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 전단사가 있을 수 없습니다. 따라서 이 $\mathfrak{U}$에서 $U$는 왼쪽 수반 함자를 갖지 않습니다.
:::

## 확인 질문

:::check[𝔘 = ∅ 이면 모노이드의 망각 함자는 왼쪽 수반 함자를 갖는가?]
갖지 않습니다. [[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$은 대상 $\emptyset$ 하나를 갖고 $\mathbf{Mon}_{\emptyset}$은 빈 범주입니다. 함자 $\mathbf{Set}_{\emptyset} \to \mathbf{Mon}_{\emptyset}$의 대상 함수는 원소가 하나인 집합에서 공집합으로의 함수여야 하므로 그런 함자가 없고, 따라서 왼쪽 수반 함자도 없습니다. (5)의 가정도 채워지지 않습니다. $F_0$이 $\mathscr{P}(\emptyset) = \{\emptyset\}$에서 공집합으로의 함수여야 하기 때문입니다.
:::

:::check[(3)의 h 가 단사가 아니면 h♯ 도 단사가 아닌가?]
그렇습니다. $h(a) = h(b)$이고 $a \ne b$이면 $\langle a \rangle \ne \langle b \rangle$이지만 $h_\sharp(\langle a \rangle) = \langle h(a) \rangle = \langle h(b) \rangle = h_\sharp(\langle b \rangle)$입니다. 거꾸로 $h$가 단사이면 $h \circ s = h \circ t$에서 길이가 같고 모든 자리에서 $s(i) = t(i)$이므로 [[string-of-symbols|기호열]]의 (1)에 의해 $s = t$, 곧 $h_\sharp$는 단사입니다.
:::
