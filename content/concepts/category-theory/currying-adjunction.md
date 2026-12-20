---
title: 곱집합과 함수 집합의 수반
title_en: The Adjunction Between Products and Function Sets
aliases: [커링, 곱과 지수의 수반, 함수 집합의 값 매기기, currying, product–exponential adjunction, evaluation map, (− × B) ⊣ (−)^B]
kind: theorem
field: category-theory
msc: ["18A40", "03E20"]
level: undergrad
summary: 집합 B 를 정해 두면 A × B 에서 C 로의 함수와 A 에서 함수 집합 C^B 로의 함수는 "변수를 하나씩 넣는" 전단사 Λ 로 짝지어지고, 이 짝은 A 와 C 를 바꾸는 함수와 어울린다. 단위는 a 를 "b 에 (a, b) 를 주는 함수"로 보내는 함수, 쌍대단위는 (u, b) 를 u(b) 로 보내는 값 매기기이고 삼각 항등식이 성립한다. 𝔘 의 부분집합마다 A × B 와 C^B 의 사본이 𝔘 안에 주어지면 곱하기 B 함자는 함수 집합 함자의 왼쪽 수반 함자이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, cartesian-product, power-set, number-of-functions, cardinality-of-products-and-function-sets, category, categories-of-structures, functor, adjunction, unit-counit-and-triangle-identities]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, 연습문제 1.3.28, p.39 (bct.txt:1890–1896). 2.1절 Definition and examples, Definition 2.1.1 뒤 문단, p.42 (bct.txt:2018), Example 2.1.6, pp.47–48 (bct.txt:2253–2299). 3.1절 Constructions with sets, Digression on arithmetic, p.69 (bct.txt:3205–3215). 4.1절 Definitions and examples, Remarks 4.1.23(c), p.91 (bct.txt:4152–4160). 6.3절 Interactions between adjoint functors and limits, Example 6.3.3, p.158 (bct.txt:7279–7292), Definition 6.3.15와 Example 6.3.16, p.164 (bct.txt:7554–7566)
    checked: original
    note: "출처 Example 2.1.6 은 집합 B 를 정해 함자 − × B 와 (−)^B : Set → Set 을 두고, 전단사 Set(A × B, C) ≅ Set(A, C^B) 를 g : A × B → C 에 (ḡ(a))(b) = g(a, b) 인 ḡ 를, f : A → C^B 에 f̄(a, b) = (f(a))(b) 인 f̄ 를 대응시키는 것으로 정의한 뒤 'Putting all this together, we obtain an adjunction' 이라 적는다. 그 예는 자연성을 확인하지 않는다(그 예와 2.1절의 연습문제 2.1.12–2.1.17 을 읽었다). Definition 6.3.15 는 이 꼴의 전단사가 'naturally in A and C' 라고 적는다. 이 항목의 (1)의 Λ 는 곱집합·함수 집합·멱집합의 크기 항목의 (5)의 것이고 출처의 ḡ 와 같은 함수이다. (3)이 그 자연성이다. 연습문제 1.3.28 은 B^A 에 대해 'a canonical function A × B^A → B' 와 'a canonical function A → B^(B^A)' 를 적으라는 물음이고, 앞의 것은 (4)의 값 매기기와 같은 꼴(곱의 순서가 반대)이다. Digression on arithmetic(3.1절)은 (A^B)^C ≅ A^{B×C} 같은 법칙을 셈의 법칙과 나란히 적고 그 법칙에 'For the last one, see Example 2.1.6' 이라 덧붙인다. 같은 곳이 적는 'A^B has m^n elements' 가 반례 '지수의 자리를 바꾸면 짝이 맞지 않는다'에서 원소를 세는 셈이다. 예시 '정수의 덧셈을 한 변수씩'은 Example 2.1.6 의 Figure 2.1(p.48)이 A = B = C = R 에서 'a map R² → R can be seen as a map from R to {maps R → R}' 라고 보는 것과 같은 발상이다. Remarks 4.1.23(c)는 Example 2.1.6 의 범주판 (− × B) ⊣ [B, −] 을 CAT 위에서 적는다. Example 6.3.3 은 이 수반에서 0 × B ≅ 0, 1^B ≅ 1 같은 동형을 얻고, Definition 6.3.15 는 − × B 가 오른쪽 수반을 갖는 범주를 cartesian closed 라 부르며 Example 6.3.16 은 Set 이 그런 범주이고 C^B 가 함수 집합 Set(B, C) 라고 적는다. 출처의 Set 은 𝔘 를 정하지 않은 범주이고, 이 사이트에서는 A × B 와 C^B 의 바탕 집합이 𝔘 의 부분집합이라는 보장이 없어서 (5)를 사본이 주어진 꼴로 진술했다. Definition 2.1.1 뒤 문단은 수반이 짝짓는 사상을 'the transpose of f' 라 부르고, 이 항목의 Λ 와 그 역이 그 뜻의 짝이다. 'curry' 는 출처에 없고 별칭 '커링'은 이 사이트가 붙였다."
status: reviewed
added: 2026-12-20
updated: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
곱집합과 순서쌍은 [[cartesian-product|곱집합]]의 것이고, $C^B$는 [[number-of-functions|함수의 개수]]의 $B$에서 $C$로의 함수 전체의 집합이다. 함수 $f \times g$와 $\Lambda$는 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (1)과 (5)의 것이고, 합성과 항등함수 $i_A$는 [[function-composition|합성]]과 [[inverse-function|역함수]]의 것이다. 범주는 [[category|범주]], 세쌍 $(S, T, f)$와 $\mathbf{Set}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]], 함자는 [[functor|함자]], 수반과 $F \dashv G$는 [[adjunction|수반 함자]], 단위·쌍대단위와 삼각 항등식은 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다.

**이 항목의 기호.** 아래에서 $B$는 정해 둔 집합이다. 집합 $A$, $C$에 대하여 곱집합·함수 집합·멱집합의 크기의 (5)의 전단사 $\Lambda : C^{A \times B} \to (C^B)^A$를 $\Lambda_{A,C}$로 쓴다. 곧 $k \in C^{A \times B}$, $a \in A$, $b \in B$에서 $\Lambda_{A,C}(k)(a)(b) = k(a, b)$이다. 함수 $h : C \to C'$에 대하여 $u \in C^B$에서의 값이 $h \circ u$인 함수 $C^B \to C'^B$를 $h_\ast$로 쓴다(이 항목 안에서만 쓰는 기호이다). 집합 $A$에 대하여 $a \in A$에서의 값이 "$b \in B$에서의 값이 $(a, b)$인 함수 $B \to A \times B$"인 함수 $A \to (A \times B)^B$를 $\gamma_A$로 쓰고, 집합 $C$에 대하여 $(u, b) \in C^B \times B$에서의 값이 $u(b)$인 함수 $C^B \times B \to C$를 $\operatorname{ev}_C$로 쓴다.

다음이 성립한다.

1. (전단사) $\Lambda_{A,C}$는 전단사이고, $w \in (C^B)^A$에서 그 역함수의 값은 $(a, b)$에서의 값이 $w(a)(b)$인 함수 $A \times B \to C$이다.
2. (두 쪽의 함수) $i_A \times i_B = i_{A \times B}$이고, 함수 $g : A' \to A$, $g' : A'' \to A'$에 대하여 $(g \circ g') \times i_B = (g \times i_B) \circ (g' \times i_B)$이다. $(i_C)_\ast = i_{C^B}$이고, 함수 $h : C \to C'$, $h' : C' \to C''$에 대하여 $(h' \circ h)_\ast = h'_\ast \circ h_\ast$이다.
3. (자연성) 함수 $g : A' \to A$, $h : C \to C'$과 $k \in C^{A \times B}$에 대하여
   $$
   \begin{aligned}
   &\Lambda_{A',C'}(h \circ k \circ (g \times i_B)) \\
   &\quad = h_\ast \circ \Lambda_{A,C}(k) \circ g
   \end{aligned}
   $$
   이다.
4. (단위와 쌍대단위) $\gamma_A = \Lambda_{A, A \times B}(i_{A \times B})$이고 $\operatorname{ev}_C = \Lambda_{C^B, C}^{-1}(i_{C^B})$이다. $k \in C^{A \times B}$와 $f \in (C^B)^A$에 대하여
   $$
   \begin{aligned}
   \Lambda_{A,C}(k) &= k_\ast \circ \gamma_A, \\
   \Lambda_{A,C}^{-1}(f) &= \operatorname{ev}_C \circ (f \times i_B)
   \end{aligned}
   $$
   이다. 또 다음 두 삼각 항등식이 성립한다.
   $$
   \begin{aligned}
   \operatorname{ev}_{A \times B} \circ (\gamma_A \times i_B) &= i_{A \times B}, \\
   (\operatorname{ev}_C)_\ast \circ \gamma_{C^B} &= i_{C^B}
   \end{aligned}
   $$
5. ($\mathfrak{U}$ 안에 사본이 주어지면) $\mathfrak{U}$가 집합이라 하자. 함수 $P_0, E_0 : \mathscr{P}(\mathfrak{U}) \to \mathscr{P}(\mathfrak{U})$와, 정의역이 $\mathscr{P}(\mathfrak{U})$이고 $A$에서의 값 $\alpha_A$가 전단사 $A \times B \to P_0(A)$인 함수 $\alpha$, $C$에서의 값 $\beta_C$가 전단사 $C^B \to E_0(C)$인 함수 $\beta$가 주어졌다고 하자. $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, A', g)$를 $(P_0(A), P_0(A'), \alpha_{A'} \circ (g \times i_B) \circ \alpha_A^{-1})$로, $(C, C', h)$를 $(E_0(C), E_0(C'), \beta_{C'} \circ h_\ast \circ \beta_C^{-1})$로 보내는 함수를 각각 $P_{\mathrm{Mor}}$, $E_{\mathrm{Mor}}$으로 쓰자.
   - (i) $P = (P_0, P_{\mathrm{Mor}})$와 $E = (E_0, E_{\mathrm{Mor}})$은 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$이다.
   - (ii) $(P_0(A), C, k)$에서의 값이 $(A, E_0(C), \beta_C \circ \Lambda_{A,C}(k \circ \alpha_A))$인 함수
     $$
     \begin{aligned}
     \varphi_{A,C} :\ &\mathbf{Set}_{\mathfrak{U}}(P(A), C) \\
     &\to \mathbf{Set}_{\mathfrak{U}}(A, E(C))
     \end{aligned}
     $$
     는 전단사이고, 이렇게 정한 $\varphi$는 $P$와 $E$ 사이의 수반이다. 따라서 $P \dashv E$이다.
:::

:::english
Fix a set $B$. For sets $A$, $C$ write $\Lambda_{A,C} : C^{A \times B} \to (C^B)^A$ for the bijection with $\Lambda_{A,C}(k)(a)(b) = k(a, b)$; for $h : C \to C'$ let $h_\ast : C^B \to C'^B$ send $u$ to $h \circ u$; let $\gamma_A : A \to (A \times B)^B$ send $a$ to the function with value $(a, b)$ at $b$ and $\operatorname{ev}_C : C^B \times B \to C$ send $(u, b)$ to $u(b)$. (1) $\Lambda_{A,C}$ is a bijection whose inverse sends $w$ to the function with value $w(a)(b)$ at $(a, b)$. (2) $i_A \times i_B = i_{A \times B}$, $(g \circ g') \times i_B = (g \times i_B) \circ (g' \times i_B)$, $(i_C)_\ast = i_{C^B}$ and $(h' \circ h)_\ast = h'_\ast \circ h_\ast$. (3) For $g : A' \to A$, $h : C \to C'$ and $k \in C^{A \times B}$, $\Lambda_{A',C'}(h \circ k \circ (g \times i_B)) = h_\ast \circ \Lambda_{A,C}(k) \circ g$. (4) $\gamma_A = \Lambda_{A,A \times B}(i_{A \times B})$, $\operatorname{ev}_C = \Lambda_{C^B,C}^{-1}(i_{C^B})$, $\Lambda_{A,C}(k) = k_\ast \circ \gamma_A$, $\Lambda_{A,C}^{-1}(f) = \operatorname{ev}_C \circ (f \times i_B)$, and the triangle identities $\operatorname{ev}_{A \times B} \circ (\gamma_A \times i_B) = i_{A \times B}$ and $(\operatorname{ev}_C)_\ast \circ \gamma_{C^B} = i_{C^B}$ hold. (5) Let $\mathfrak{U}$ be a set, and suppose given functions $P_0, E_0 : \mathscr{P}(\mathfrak{U}) \to \mathscr{P}(\mathfrak{U})$ and bijections $\alpha_A : A \times B \to P_0(A)$, $\beta_C : C^B \to E_0(C)$. Sending $(A, A', g)$ to $(P_0(A), P_0(A'), \alpha_{A'} \circ (g \times i_B) \circ \alpha_A^{-1})$ and $(C, C', h)$ to $(E_0(C), E_0(C'), \beta_{C'} \circ h_\ast \circ \beta_C^{-1})$ defines functors $P$, $E : \mathbf{Set}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$, and $\varphi_{A,C}$ sending $(P_0(A), C, k)$ to $(A, E_0(C), \beta_C \circ \Lambda_{A,C}(k \circ \alpha_A))$ is a bijection $\mathbf{Set}_{\mathfrak{U}}(P(A), C) \to \mathbf{Set}_{\mathfrak{U}}(A, E(C))$ forming an adjunction between $P$ and $E$; so $P \dashv E$.
:::

## 직관

두 변수 함수 $k(a, b)$는 첫 변수 $a$를 먼저 넣고 나면 남은 변수 $b$의 함수가 됩니다. 그래서 $k$는 "$a$마다 $B$에서 $C$로의 함수 하나"를 주는 함수 $\Lambda(k) : A \to C^B$와 같은 정보이고, 이것이 (1)입니다. 출처는 이것을 문장 부호만 바꾸는 일이라 부릅니다.

(3)은 이 짝이 앞뒤에서 함수를 붙여도 흐트러지지 않는다는 말입니다. 첫 변수에 미리 $g$를 넣고 결과에 $h$를 붙인 두 변수 함수는, $\Lambda(k)$의 앞에 $g$를, 뒤에 "결과에 $h$를 붙이기"를 놓은 것과 같습니다. 단위 $\gamma_A$는 "$a$를 정해 두고 $b$만 받는 함수"이고, 쌍대단위 $\operatorname{ev}_C$는 함수에 점을 넣는 값 매기기입니다.

출처는 이것을 함자 $- \times B$와 $(-)^B$ 사이의 수반이라 부르지만, 이 사이트의 범주 $\mathbf{Set}_{\mathfrak{U}}$에는 대상이 $\mathfrak{U}$의 부분집합이어야 하고 $A \times B$나 $C^B$는 대개 그렇지 않습니다. 그래서 (1)–(4)는 범주 없이 집합과 함수로 진술하고, (5)만 "$\mathfrak{U}$ 안에 사본이 주어지면"이라는 꼴로 범주의 수반을 말합니다.

## 증명

:::idea
(1)은 앞 강의의 (5) 그대로입니다. (2)–(4)는 두 함수가 모든 점에서 같은 값을 갖는지 계산합니다. (5)는 사본으로 옮기는 전단사들을 (1)과 합성해 전단사를 얻고, 두 자연성을 (3)에서 $g$나 $h$를 항등함수로 둔 경우로 얻습니다.
:::

:::proof
함수는 순서쌍의 집합이므로, 정의역이 같고 모든 점에서 값이 같은 두 함수는 같다. 아래의 등식은 모두 이것으로 보인다.

**(1)** [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (5)이다.

**(2)** $(a, b) \in A \times B$에서 $(i_A \times i_B)(a, b) = (a, b)$이다. $(a'', b) \in A'' \times B$에서 두 함수 $(g \circ g') \times i_B$와 $(g \times i_B) \circ (g' \times i_B)$의 값은 모두 $(g(g'(a'')), b)$이다. $u \in C^B$에서 $(i_C)_\ast(u) = i_C \circ u = u$이고, $(h' \circ h)_\ast(u) = h' \circ h \circ u = h'_\ast(h_\ast(u))$이다.

**(3)** $a' \in A'$, $b \in B$에서 왼쪽의 값은
$$
\begin{aligned}
&\Lambda_{A',C'}(h \circ k \circ (g \times i_B))(a')(b) \\
&\quad = h(k(g(a'), b))
\end{aligned}
$$
이고, 오른쪽의 값은 $h_\ast(\Lambda_{A,C}(k)(g(a')))(b) = h(\Lambda_{A,C}(k)(g(a'))(b)) = h(k(g(a'), b))$이다. 두 쪽은 모두 $A'$에서 $C'^B$로의 함수이고 모든 $a'$에서 값이 같은 함수이므로 같다.

**(4)** $\Lambda_{A,A \times B}(i_{A \times B})(a)(b) = (a, b) = \gamma_A(a)(b)$이므로 첫 등식이 성립한다. (1)에 의해 $\Lambda_{C^B,C}^{-1}(i_{C^B})$는 $(u, b)$에서의 값이 $i_{C^B}(u)(b) = u(b)$인 함수, 곧 $\operatorname{ev}_C$이다. $k \in C^{A \times B}$이면 $(k_\ast \circ \gamma_A)(a)(b) = k(\gamma_A(a)(b)) = k(a, b) = \Lambda_{A,C}(k)(a)(b)$이다. $f \in (C^B)^A$이면 $(\operatorname{ev}_C \circ (f \times i_B))(a, b) = \operatorname{ev}_C(f(a), b) = f(a)(b)$이고, (1)에 의해 이것이 $\Lambda_{A,C}^{-1}(f)$의 $(a, b)$에서의 값이다.

삼각 항등식: $(a, b) \in A \times B$이면 $\operatorname{ev}_{A \times B}(\gamma_A(a), b) = \gamma_A(a)(b) = (a, b)$이다. $u \in C^B$, $b \in B$이면 $((\operatorname{ev}_C)_\ast(\gamma_{C^B}(u)))(b) = \operatorname{ev}_C(\gamma_{C^B}(u)(b)) = \operatorname{ev}_C(u, b) = u(b)$이므로 $(\operatorname{ev}_C)_\ast(\gamma_{C^B}(u)) = u$이다.

**(5)** [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Set}_{\mathfrak{U}}(S, T)$는 $f : S \to T$가 함수인 세쌍 $(S, T, f)$ 전체이고, 합성은 함수의 합성, $1_S = (S, S, i_S)$이다.

(i) $\alpha_{A'} \circ (g \times i_B) \circ \alpha_A^{-1}$은 $P_0(A)$에서 $P_0(A')$으로의 함수이므로 $P_{\mathrm{Mor}}$의 값은 $P(A)$에서 $P(A')$으로의 사상이다. (2)에서 $P_{\mathrm{Mor}}(1_A) = (P_0(A), P_0(A), \alpha_A \circ i_{A \times B} \circ \alpha_A^{-1}) = 1_{P(A)}$이고, $(A'', A', g')$와 $(A', A, g)$에 대하여
$$
\begin{aligned}
&\alpha_A \circ (g \times i_B) \circ \alpha_{A'}^{-1} \\
&\qquad \circ \alpha_{A'} \circ (g' \times i_B) \circ \alpha_{A''}^{-1} \\
&\quad = \alpha_A \circ ((g \circ g') \times i_B) \circ \alpha_{A''}^{-1}
\end{aligned}
$$
이므로 $P$는 합성을 지킨다. 같은 계산을 $\beta$, $h_\ast$와 (2)의 뒤 두 등식으로 하면 $E$도 함자이다.

(ii) 전단사: $\mathbf{Set}_{\mathfrak{U}}(P(A), C)$의 원소 $(P_0(A), C, k)$와 함수 $k \in C^{P_0(A)}$는 하나씩 짝지어진다. $\alpha_A$가 전단사이므로 곱집합·함수 집합·멱집합의 크기의 (4)의 (i)에 의해 $k$에 $k \circ \alpha_A$를 대응시키는 함수 $C^{P_0(A)} \to C^{A \times B}$는 전단사이고, (1)에 의해 $\Lambda_{A,C}$는 전단사이며, $\beta_C$가 전단사이므로 같은 항목의 (3)에 의해 $w$에 $\beta_C \circ w$를 대응시키는 함수 $(C^B)^A \to E_0(C)^A$는 전단사이다. $E_0(C)^A$의 원소 $f$와 $(A, E_0(C), f) \in \mathbf{Set}_{\mathfrak{U}}(A, E(C))$도 하나씩 짝지어진다. $\varphi_{A,C}$는 이 전단사들의 합성이므로 전단사이다.

$C$에 대한 자연성: $q = (C, C', h)$이면 $q \circ (P_0(A), C, k) = (P_0(A), C', h \circ k)$이므로, (3)에서 $g = i_A$로 두고((2)에 의해 $i_A \times i_B = i_{A \times B}$)
$$
\begin{aligned}
&\beta_{C'} \circ \Lambda_{A,C'}(h \circ k \circ \alpha_A) \\
&\quad = \beta_{C'} \circ h_\ast \circ \Lambda_{A,C}(k \circ \alpha_A) \\
&\quad = (\beta_{C'} \circ h_\ast \circ \beta_C^{-1}) \\
&\qquad \circ \beta_C \circ \Lambda_{A,C}(k \circ \alpha_A)
\end{aligned}
$$
이다. 왼쪽은 $\varphi_{A,C'}(q \circ (P_0(A), C, k))$의 셋째 성분이고 오른쪽은 $E(q) \circ \varphi_{A,C}((P_0(A), C, k))$의 셋째 성분이다.

$A$에 대한 자연성: $p = (A', A, g)$이면 $(P_0(A), C, k) \circ P(p) = (P_0(A'), C, k \circ \alpha_A \circ (g \times i_B) \circ \alpha_{A'}^{-1})$이므로, 그 $\varphi_{A',C}$의 값의 셋째 성분은 $\beta_C \circ \Lambda_{A',C}(k \circ \alpha_A \circ (g \times i_B))$이다. (3)에서 $h = i_C$로 두면((2)에 의해 $(i_C)_\ast = i_{C^B}$) 이것은 $\beta_C \circ \Lambda_{A,C}(k \circ \alpha_A) \circ g$이고, $\varphi_{A,C}((P_0(A), C, k)) \circ p$의 셋째 성분과 같다. 두 쪽 모두 첫째, 둘째 성분은 $A'$, $E_0(C)$이다. 따라서 $\varphi$는 [[adjunction|수반 함자]]의 전단사 조건과 두 자연성을 만족한다.
:::

## 예시와 반례

:::example[정수의 덧셈을 한 변수씩]
$A = B = C = \mathbb{Z}$이고 $k(a, b) = a + b$라 합시다. $\Lambda_{\mathbb{Z},\mathbb{Z}}(k)(a)$는 $b$에서의 값이 $a + b$인 함수, 곧 "$a$를 더하는 함수"입니다. $a \ne a'$이면 두 함수의 $0$에서의 값 $a$와 $a'$이 달라 $\Lambda(k)(a) \ne \Lambda(k)(a')$이므로 $\Lambda(k) : \mathbb{Z} \to \mathbb{Z}^{\mathbb{Z}}$는 단사입니다.

(3)을 $g(a) = 2a$, $h(c) = -c$로 확인해 봅시다. 왼쪽 $\Lambda(h \circ k \circ (g \times i_{\mathbb{Z}}))(a)$는 $b$에서의 값이 $h(k(2a, b)) = -(2a + b)$인 함수입니다. 오른쪽 $h_\ast(\Lambda(k)(g(a)))$는 "$2a$를 더하는 함수" 뒤에 $h$를 붙인 함수이므로 $b$에서의 값이 $-(2a + b)$입니다. 두 쪽이 같습니다. (4)의 $\gamma_{\mathbb{Z}}(3)$은 $b$를 $(3, b)$로 보내는 함수이고, $k_\ast(\gamma_{\mathbb{Z}}(3))$은 $b$를 $3 + b$로 보내는 함수로 $\Lambda(k)(3)$과 같습니다.
:::

:::counterexample[지수의 자리를 바꾸면 짝이 맞지 않는다]
(1)에서 함수 집합의 지수 자리에는 곱에서 떼어 낸 집합 $B$가 옵니다. $A = \{1\}$, $B = \{1, 2\}$, $C = \{1\}$로 두면 [[number-of-functions|함수의 개수]]의 (3)에 의해 $C^{A \times B}$는 원소가 $1^2 = 1$개이고 $(C^B)^A$도 원소가 $1$개이지만, 자리를 바꾼 $(B^C)^A$는 원소가 $(2^1)^1 = 2$개입니다. 그래서 $A \times B$에서 $C$로의 함수와 $A$에서 $B^C$로의 함수는 일반적으로 하나씩 짝지어지지 않습니다.
:::

## 확인 질문

:::check[B = ∅ 이면 (1) 의 두 집합은 무엇인가?]
$A \times \emptyset = \emptyset$이므로 [[number-of-functions|함수의 개수]]의 (1)에 의해 $C^{A \times \emptyset} = C^{\emptyset} = \{\emptyset\}$입니다. 또 $C^{\emptyset} = \{\emptyset\}$이므로 $(C^{\emptyset})^A$는 $A$에서 원소 하나인 집합으로의 함수 전체이고, 그런 함수는 모든 점을 $\emptyset$으로 보내는 것 하나뿐입니다. 두 집합 모두 원소가 하나이고 $\Lambda_{A,C}$는 빈 함수를 그 함수로 보냅니다. $C = \emptyset$이어도 마찬가지입니다.
:::

:::check[𝔘 = ∅ 이면 (5) 의 가정은 언제 채워지는가?]
$\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 $P_0(\emptyset) = E_0(\emptyset) = \emptyset$일 수밖에 없습니다. $\alpha_\emptyset : \emptyset \times B = \emptyset \to \emptyset$은 빈 함수로 늘 전단사입니다. $\beta_\emptyset : \emptyset^B \to \emptyset$이 전단사이려면 $\emptyset^B = \emptyset$이어야 하고, [[number-of-functions|함수의 개수]]의 (1)에 의해 이것은 정확히 $B \ne \emptyset$일 때입니다. 따라서 가정은 $B \ne \emptyset$일 때만 채워집니다. $B = \emptyset$이면 (5)는 아무것도 말하지 않지만, 그때도 $\mathbf{Set}_{\emptyset}$에는 대상과 사상이 하나씩뿐이어서 그 위의 유일한 함자는 항등 함자이고, 항등 함자는 자기 자신과 수반입니다(사상 집합 사이의 항등함수들이 수반의 조건을 만족합니다).
:::
