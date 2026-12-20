---
title: 수반 함자의 유일성
title_en: Uniqueness of Adjoints
aliases: [왼쪽 수반 함자의 유일성, 오른쪽 수반 함자의 유일성, 수반 함자는 동형을 빼고 하나뿐이다, adjoints are unique up to isomorphism, uniqueness of left adjoints, uniqueness of right adjoints]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 한 함자 G 의 두 왼쪽 수반 함자 F, F′ 사이에는 단위와 맞는 자연 동형이 정확히 하나 있고, 두 수반은 그 자연 동형으로 서로 옮겨진다. 거꾸로 F 와 자연 동형인 함자는 모두 G 의 왼쪽 수반 함자이다. 오른쪽 수반 함자도 쌍대단위와 맞는 자연 동형 하나로 같은 성질을 갖는다. 증명은 보편 화살이 동형사상 하나로 이어진다는 것으로 한다.
requires: [function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, inverse-function, partial-order, category, isomorphism-in-a-category, initial-and-terminal-objects, functor, natural-transformation, natural-isomorphism, preorder, small-categories-as-structures, examples-of-functors, adjunction, unit-counit-and-triangle-identities, comma-category, adjunction-from-universal-arrows]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.1절 Definition and examples, Remarks 2.1.2(d), p.43 (bct.txt:2051–2053), Definition 2.1.7 뒤 문단, pp.48–49 (bct.txt:2309–2310), Lemma 2.1.8, p.49 (bct.txt:2313–2318), Example 2.1.9, p.49 (bct.txt:2319–2325). 4.3절 Consequences of the Yoneda lemma, Example 4.3.13, p.105 (bct.txt:4800–4807), 연습문제 4.3.18, p.106 (bct.txt:4833–4844)
    checked: original
    note: "출처 Remarks 2.1.2(d)(p.43)는 'if it does, it is unique up to isomorphism … The same goes for right adjoints. We prove this later (Example 4.3.13)' 라고 진술만 한다. 출처 Example 4.3.13(p.105)은 왼쪽 수반 함자의 유일성을 요네다 보조정리의 따름정리(Corollary 4.3.10)로 보이고, 'this isomorphism is natural in A' 라고 쓰며, 오른쪽 수반 함자는 'Dually' 라고 하고 연습문제 4.3.18을 가리킨다. 연습문제 4.3.18(c)(p.106)은 오른쪽 수반 함자의 유일성을 요네다 매장이 충실하고 충만하다는 것으로 보이라고 한다. 이 항목은 요네다 보조정리 대신 보편 화살이 동형사상 하나로 이어진다는 것(쉼표 범주 항목의 (5)의 (i)과 (6), 시작 대상의 유일성)으로 증명했다. 출처 Example 4.3.13은 자연 동형이 단위와 맞는 하나뿐인 것이라는 것, 수반이 그 자연 동형으로 옮겨진다는 식, 그리고 (3)의 역방향을 적지 않고, 이 항목의 (1)–(3)이 그것을 진술한다. 반례 '왼쪽 수반 함자가 둘인 경우'는 출처 Example 2.1.9(p.49)의 수반(범주에서 1 로의 함자의 왼쪽 수반이 시작 대상)을 시작 대상이 둘인 범주에서 본 것이고, 출처 Lemma 2.1.8(p.49)은 두 시작 대상 사이에 동형사상이 정확히 하나 있다는 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상과 역사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 자연 변환은 [[natural-transformation|자연 변환]]의 것이고, 자연 동형과 함자 사이의 $\cong$은 [[natural-isomorphism|자연 동형]]의 것이다. 수반, 전단사 조건과 두 자연성, $\varphi_{A,B}^{-1}$, 왼쪽·오른쪽 수반 함자, $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다.

$\mathscr{A}$, $\mathscr{B}$가 범주라 하자.

1. (두 왼쪽 수반 함자를 잇는 자연 동형) $G : \mathscr{B} \to \mathscr{A}$와 $F, F' : \mathscr{A} \to \mathscr{B}$가 함자이고, $\varphi$가 $F$와 $G$ 사이의 수반이고 $\eta$가 그 단위이며, $\varphi'$이 $F'$과 $G$ 사이의 수반이고 $\eta'$이 그 단위라 하자. 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\theta_A \in \mathscr{B}(F(A), F'(A))$이고
   $$
   G(\theta_A) \circ \eta_A = \eta'_A
   $$
   인 함수 $\theta : \operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 정확히 하나 있고, $\theta_A = \varphi_{A,F'(A)}^{-1}(\eta'_A)$이다. 이 $\theta$는 $F$에서 $F'$으로의 자연 동형이다. 따라서 $F \cong F'$이다.
2. (두 수반을 옮기는 식) (1)의 상황에서 모든 $A \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$, $g \in \mathscr{B}(F'(A), B)$에서
   $$
   \varphi'_{A,B}(g) = \varphi_{A,B}(g \circ \theta_A)
   $$
   이다. (1)의 $\theta$는 이 식을 만족하는 함수 $\operatorname{Ob}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$(값 $\theta_A \in \mathscr{B}(F(A), F'(A))$) 가운데 하나뿐인 것이다. 또 $\varepsilon$, $\varepsilon'$이 $\varphi$, $\varphi'$의 쌍대단위이면 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\varepsilon'_B \circ \theta_{G(B)} = \varepsilon_B$이다.
3. (자연 동형인 함자도 왼쪽 수반 함자) $G : \mathscr{B} \to \mathscr{A}$와 $F, F' : \mathscr{A} \to \mathscr{B}$가 함자이고 $\varphi$가 $F$와 $G$ 사이의 수반이며 $\eta$가 그 단위라 하자. $\theta$가 $F$에서 $F'$으로의 자연 동형이면, $g \in \mathscr{B}(F'(A), B)$에서의 값을 $\varphi_{A,B}(g \circ \theta_A)$로 정한 $\psi$는 $F'$과 $G$ 사이의 수반이고, 그 단위의 $A$에서의 성분은 $G(\theta_A) \circ \eta_A$이다. 따라서 $F \dashv G$이면, 함자 $F' : \mathscr{A} \to \mathscr{B}$에 대하여 $F' \dashv G$인 것은 정확히 $F' \cong F$일 때이다.
4. (오른쪽 수반 함자) $F : \mathscr{A} \to \mathscr{B}$와 $G, G' : \mathscr{B} \to \mathscr{A}$가 함자이고, $\varphi$가 $F$와 $G$ 사이의 수반이고 $\varepsilon$이 그 쌍대단위이며, $\varphi'$이 $F$와 $G'$ 사이의 수반이고 $\varepsilon'$이 그 쌍대단위라 하자.
   - (i) 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $\sigma_B \in \mathscr{A}(G(B), G'(B))$이고 $\varepsilon'_B \circ F(\sigma_B) = \varepsilon_B$인 함수 $\sigma : \operatorname{Ob}\mathscr{B} \to \operatorname{Mor}\mathscr{A}$가 정확히 하나 있고, $\sigma_B = \varphi'_{G(B),B}(\varepsilon_B)$이다. 이 $\sigma$는 $G$에서 $G'$으로의 자연 동형이다. 따라서 $G \cong G'$이다.
   - (ii) 모든 $A$, $B$와 $g \in \mathscr{B}(F(A), B)$에서 $\varphi'_{A,B}(g) = \sigma_B \circ \varphi_{A,B}(g)$이고, (i)의 $\sigma$는 이 식을 만족하는 함수(값 $\sigma_B \in \mathscr{A}(G(B), G'(B))$) 가운데 하나뿐인 것이다. 또 $\eta$, $\eta'$이 $\varphi$, $\varphi'$의 단위이면 모든 $A$에서 $\sigma_{F(A)} \circ \eta_A = \eta'_A$이다.
   - (iii) 거꾸로 $\sigma$가 $G$에서 $G'$으로의 자연 동형이면, $g \in \mathscr{B}(F(A), B)$에서의 값을 $\sigma_B \circ \varphi_{A,B}(g)$로 정한 함수는 $F$와 $G'$ 사이의 수반이다. 따라서 $F \dashv G$이면, 함자 $G' : \mathscr{B} \to \mathscr{A}$에 대하여 $F \dashv G'$인 것은 정확히 $G' \cong G$일 때이다.
:::

:::english
Let $G : \mathscr{B} \to \mathscr{A}$ have two left adjoints $F$ and $F'$, with units $\eta$ and $\eta'$. There is exactly one family $\theta_A : F(A) \to F'(A)$ with $G(\theta_A) \circ \eta_A = \eta'_A$; it is a natural isomorphism $F \to F'$, and the two adjunctions are related by $\varphi'(g) = \varphi(g \circ \theta_A)$. Conversely every functor naturally isomorphic to $F$ is left adjoint to $G$. Dually, two right adjoints $G$, $G'$ of $F$ are linked by exactly one family $\sigma_B$ with $\varepsilon'_B \circ F(\sigma_B) = \varepsilon_B$, which is a natural isomorphism, and $\varphi'(g) = \sigma_B \circ \varphi(g)$. So adjoints are unique up to a unique isomorphism compatible with the unit (or counit).
:::

## 직관

[[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (1)에 의해 $G$의 왼쪽 수반 함자 $F$는 대상 $A$마다 $A$에서 $G$로의 보편 화살 $(F(A), \eta_A)$를 하나씩 골라 놓은 것입니다. 보편 화살은 쉼표 범주의 시작 대상이므로, 둘을 골랐다면 둘은 단위와 맞는 동형사상 하나로 이어집니다((1)). 그래서 두 왼쪽 수반 함자는 "보편 화살 $(F(A), \eta_A)$를 어떻게 고르는가"만 다를 수 있고, 그 차이는 단위와 맞는 자연 동형 하나가 정확히 맞춰 줍니다.

$F(A)$와 $F'(A)$가 같은 대상일 필요는 없습니다. 반례 '왼쪽 수반 함자가 둘인 경우'처럼 왼쪽 수반 함자가 실제로 둘 있을 수 있고, 예시 '부분순서집합에서는 왼쪽 수반 함자가 하나뿐이다'처럼 동형인 두 대상이 늘 같은 범주에서는 정말 하나뿐입니다.

## 증명

:::idea
(1)은 $(F(A), \eta_A)$와 $(F'(A), \eta'_A)$가 모두 $A$에서 $G$로의 보편 화살이라는 것에 [[comma-category|쉼표 범주]]의 (5)의 (i)을 쓰고, 자연성은 두 사상이 같은 사상을 $\eta_A$로 나눈 몫이라는 것으로 보입니다. (2)는 $\varphi'(g) = G(g) \circ \eta'_A$에 (1)의 식을 넣은 것입니다. (3)은 수반의 조건을 직접 확인합니다. (4)는 쌍대단위와 [[comma-category|쉼표 범주]]의 (6)으로 같은 일을 합니다.
:::

:::proof
**(1)** [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (1)에 의해 $(F(A), \eta_A)$와 $(F'(A), \eta'_A)$는 모두 $A$에서 $G$로의 보편 화살이다. [[comma-category|쉼표 범주]]의 (5)의 (i)에 의해 $G(q) \circ \eta_A = \eta'_A$인 $q \in \mathscr{B}(F(A), F'(A))$가 정확히 하나 있고 이 $q$는 동형사상이다. 그 $q$를 $\theta_A$로 두면 $\theta$는 조건을 만족하는 하나뿐인 함수이다. [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (1)을 $f = \eta'_A \in \mathscr{A}(A, G(F'(A)))$에 쓰면 $\theta_A = \varphi_{A,F'(A)}^{-1}(\eta'_A)$이다.

자연성을 보이자. $p \in \mathscr{A}(A, A')$이라 하고 $x = F'(p) \circ \theta_A$, $y = \theta_{A'} \circ F(p)$로 두면 $x, y \in \mathscr{B}(F(A), F'(A'))$이다. $\eta'$이 $1_{\mathscr{A}}$에서 $G \circ F'$으로의 자연 변환이므로
$$
\begin{aligned}
&G(x) \circ \eta_A \\
&\quad = G(F'(p)) \circ G(\theta_A) \circ \eta_A \\
&\quad = G(F'(p)) \circ \eta'_A \\
&\quad = \eta'_{A'} \circ p
\end{aligned}
$$
이고, $\eta$가 $1_{\mathscr{A}}$에서 $G \circ F$로의 자연 변환이므로
$$
\begin{aligned}
&G(y) \circ \eta_A \\
&\quad = G(\theta_{A'}) \circ G(F(p)) \circ \eta_A \\
&\quad = G(\theta_{A'}) \circ \eta_{A'} \circ p \\
&\quad = \eta'_{A'} \circ p
\end{aligned}
$$
이다. $(F(A), \eta_A)$가 보편 화살이므로 $G(q) \circ \eta_A = \eta'_{A'} \circ p$인 $q \in \mathscr{B}(F(A), F'(A'))$은 하나뿐이고, 따라서 $x = y$이다. 그러므로 $\theta$는 $F$에서 $F'$으로의 자연 변환이고, 성분이 모두 동형사상이므로 [[natural-isomorphism|자연 동형]]의 (1)에 의해 자연 동형이다.

**(2)** [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)를 $\varphi'$과 $\varphi$에 쓰면
$$
\begin{aligned}
&\varphi'_{A,B}(g) \\
&\quad = G(g) \circ \eta'_A \\
&\quad = G(g) \circ G(\theta_A) \circ \eta_A \\
&\quad = G(g \circ \theta_A) \circ \eta_A \\
&\quad = \varphi_{A,B}(g \circ \theta_A)
\end{aligned}
$$
이다. 다른 함수 $\theta''$(값 $\theta''_A \in \mathscr{B}(F(A), F'(A))$)이 같은 식을 만족하면 $B = F'(A)$, $g = 1_{F'(A)}$에서 $\eta'_A = \varphi_{A,F'(A)}(\theta''_A) = G(\theta''_A) \circ \eta_A$이므로 (1)의 유일성에 의해 $\theta'' = \theta$이다.

쌍대단위의 정의에 의해 $\varphi'_{G(B),B}(\varepsilon'_B) = 1_{G(B)}$이다. 앞의 식에 의해 이것은 $\varphi_{G(B),B}(\varepsilon'_B \circ \theta_{G(B)})$이고, $\varphi_{G(B),B}(\varepsilon_B) = 1_{G(B)}$이므로 $\varphi_{G(B),B}$가 단사라는 것에서 $\varepsilon'_B \circ \theta_{G(B)} = \varepsilon_B$이다.

**(3)** $A$, $B$마다 $g \in \mathscr{B}(F'(A), B)$에서의 값이 $g \circ \theta_A$인 함수는 $h \in \mathscr{B}(F(A), B)$에서의 값이 $h \circ \theta_A^{-1}$인 함수를 역함수로 가지므로 전단사이고, $\psi_{A,B}$는 이것과 전단사 $\varphi_{A,B}$의 합성이므로 [[composition-preserves-injectivity-and-surjectivity|합성이 단사와 전사를 보존한다는 것]]에 의해 $\mathscr{B}(F'(A), B)$에서 $\mathscr{A}(A, G(B))$로의 전단사이다. $q \in \mathscr{B}(B, B')$이면 $\varphi$의 $B$에 대한 자연성에 의해
$$
\begin{aligned}
&\psi_{A,B'}(q \circ g) \\
&\quad = G(q) \circ \varphi_{A,B}(g \circ \theta_A) \\
&\quad = G(q) \circ \psi_{A,B}(g)
\end{aligned}
$$
이다. $p \in \mathscr{A}(A', A)$이면 $\theta$의 자연성 $F'(p) \circ \theta_{A'} = \theta_A \circ F(p)$와 $\varphi$의 $A$에 대한 자연성에 의해
$$
\begin{aligned}
&\psi_{A',B}(g \circ F'(p)) \\
&\quad = \varphi_{A',B}(g \circ \theta_A \circ F(p)) \\
&\quad = \psi_{A,B}(g) \circ p
\end{aligned}
$$
이다. 따라서 $\psi$는 $F'$과 $G$ 사이의 수반이고, 그 단위의 성분은 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)에 의해 $\psi_{A,F'(A)}(1_{F'(A)}) = \varphi_{A,F'(A)}(\theta_A) = G(\theta_A) \circ \eta_A$이다.

마지막 문장: $F' \dashv G$이면 (1)에 의해 $F \cong F'$이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $F' \cong F$이다. 거꾸로 $F' \cong F$이면 같은 항목의 (2)에 의해 $F$에서 $F'$으로의 자연 동형이 있으므로 앞에서 본 것에 의해 $F' \dashv G$이다.

**(4)** (i) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (6)의 (i)에 의해 $(G(B), \varepsilon_B)$와 $(G'(B), \varepsilon'_B)$는 모두 $F$에서 $B$로의 보편 화살이다. [[comma-category|쉼표 범주]]의 (6)을 $(A, v) = (G'(B), \varepsilon'_B)$, $(A', v') = (G(B), \varepsilon_B)$에 쓰면 $\varepsilon'_B \circ F(p) = \varepsilon_B$인 $p \in \mathscr{A}(G(B), G'(B))$가 정확히 하나 있고 이 $p$는 동형사상이다. 그 $p$를 $\sigma_B$로 둔다. [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (6)의 (i)을 $\varphi'$과 $g = \varepsilon_B \in \mathscr{B}(F(G(B)), B)$에 쓰면 $\sigma_B = \varphi'_{G(B),B}(\varepsilon_B)$이다.

$q \in \mathscr{B}(B, B')$이라 하고 $x = G'(q) \circ \sigma_B$, $y = \sigma_{B'} \circ G(q)$로 두면 $x, y \in \mathscr{A}(G(B), G'(B'))$이다. $\varepsilon'$이 $F \circ G'$에서 $1_{\mathscr{B}}$로의 자연 변환이므로
$$
\begin{aligned}
&\varepsilon'_{B'} \circ F(x) \\
&\quad = \varepsilon'_{B'} \circ F(G'(q)) \circ F(\sigma_B) \\
&\quad = q \circ \varepsilon'_B \circ F(\sigma_B) = q \circ \varepsilon_B
\end{aligned}
$$
이고, $\varepsilon$이 $F \circ G$에서 $1_{\mathscr{B}}$로의 자연 변환이므로
$$
\begin{aligned}
&\varepsilon'_{B'} \circ F(y) \\
&\quad = \varepsilon'_{B'} \circ F(\sigma_{B'}) \circ F(G(q)) \\
&\quad = \varepsilon_{B'} \circ F(G(q)) = q \circ \varepsilon_B
\end{aligned}
$$
이다. $(G'(B'), \varepsilon'_{B'})$이 $F$에서 $B'$으로의 보편 화살이므로 $\varepsilon'_{B'} \circ F(p) = q \circ \varepsilon_B$인 $p \in \mathscr{A}(G(B), G'(B'))$은 하나뿐이고, 따라서 $x = y$이다. 그러므로 $\sigma$는 자연 변환이고, [[natural-isomorphism|자연 동형]]의 (1)에 의해 자연 동형이다.

(ii) [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 (2)에 의해 $\varphi'^{-1}_{A,B}(f) = \varepsilon'_B \circ F(f)$이므로
$$
\begin{aligned}
&\varphi'^{-1}_{A,B}(\sigma_B \circ \varphi_{A,B}(g)) \\
&\quad = \varepsilon'_B \circ F(\sigma_B) \circ F(\varphi_{A,B}(g)) \\
&\quad = \varepsilon_B \circ F(\varphi_{A,B}(g)) = g
\end{aligned}
$$
이다. 마지막 등호는 같은 항목의 (2)를 $\varphi$에 쓴 것이다. 양쪽에 $\varphi'_{A,B}$를 쓰면 $\sigma_B \circ \varphi_{A,B}(g) = \varphi'_{A,B}(g)$이다. 다른 함수 $\sigma''$(값 $\sigma''_B \in \mathscr{A}(G(B), G'(B))$)이 같은 식을 만족하면 $A = G(B)$, $g = \varepsilon_B$에서 $\varphi_{G(B),B}(\varepsilon_B) = 1_{G(B)}$이므로 $\sigma''_B = \varphi'_{G(B),B}(\varepsilon_B) = \sigma_B$이다. 단위의 정의에 의해 $\eta'_A = \varphi'_{A,F(A)}(1_{F(A)}) = \sigma_{F(A)} \circ \varphi_{A,F(A)}(1_{F(A)}) = \sigma_{F(A)} \circ \eta_A$이다.

(iii) 이 함수를 $\chi$로 쓰자. $\chi_{A,B}$는 전단사 $\varphi_{A,B}$와, $f$에서의 값이 $\sigma_B \circ f$인 전단사(역함수는 $f'$에서의 값이 $\sigma_B^{-1} \circ f'$인 함수)의 합성이므로 전단사이다. $q \in \mathscr{B}(B, B')$이면 $\varphi$의 $B$에 대한 자연성과 $\sigma$의 자연성 $\sigma_{B'} \circ G(q) = G'(q) \circ \sigma_B$에 의해
$$
\begin{aligned}
&\chi_{A,B'}(q \circ g) \\
&\quad = \sigma_{B'} \circ G(q) \circ \varphi_{A,B}(g) \\
&\quad = G'(q) \circ \chi_{A,B}(g)
\end{aligned}
$$
이고, $p \in \mathscr{A}(A', A)$이면 $\varphi$의 $A$에 대한 자연성에 의해 $\chi_{A',B}(g \circ F(p)) = \sigma_B \circ \varphi_{A,B}(g) \circ p = \chi_{A,B}(g) \circ p$이다. 따라서 $\chi$는 $F$와 $G'$ 사이의 수반이다. 마지막 문장은 (3)의 마지막 문장과 같은 논법으로 (i)과 이것에서 나온다.
:::

## 예시와 반례

:::example[부분순서집합에서는 왼쪽 수반 함자가 하나뿐이다]
$(P, \preceq_1)$, $(T, \preceq_2)$가 부분순서집합이고 $G : \mathscr{C}_{\preceq_2} \to \mathscr{C}_{\preceq_1}$이 함자라 합시다. $F \dashv G$이고 $F' \dashv G$이면 (1)에 의해 모든 $s \in P$에서 $\mathscr{C}_{\preceq_2}$의 동형사상 $\theta_s \in \mathscr{C}_{\preceq_2}(F(s), F'(s))$가 있고, [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 $F(s) \preceq_2 F'(s)$이고 $F'(s) \preceq_2 F(s)$입니다. $\preceq_2$가 반대칭이므로 $F(s) = F'(s)$입니다. [[examples-of-functors|함자의 예]]의 (6)에 의해 두 범주 사이의 함자는 대상의 함수로 정해지므로 $F = F'$입니다. 이때 $\theta_s = (F(s), F(s))$는 항등사상입니다.
:::

:::counterexample[왼쪽 수반 함자가 둘인 경우]
$P = \{a, b\}$ 위의 준순서 $\preceq = P \times P$를 두고 $\mathscr{C} = \mathscr{C}_{\preceq}$라 합시다. 모든 $x, y \in P$에서 $\mathscr{C}(x, y) = \{(x, y)\}$이므로 $a$와 $b$는 둘 다 $\mathscr{C}$의 [[initial-and-terminal-objects|시작 대상]]입니다. $\mathscr{D}$가 $\{x_0\}$ 위의 이산 범주이고 $K : \mathscr{C} \to \mathscr{D}$, $J_a, J_b : \mathscr{D} \to \mathscr{C}$가 [[adjunction|수반 함자]]의 (5)의 (i)의 함자이면, 그 항목의 (5)의 (ii)에 의해 $J_a \dashv K$이고 $J_b \dashv K$입니다. $J_a(x_0) = a \ne b = J_b(x_0)$이므로 $J_a \ne J_b$이고, 왼쪽 수반 함자는 같음까지는 정해지지 않습니다. (1)이 주는 자연 동형의 성분 $\theta_{x_0}$는 $\mathscr{C}(a, b)$의 하나뿐인 원소 $(a, b)$입니다.
:::

## 확인 질문

:::check[(1)에서 F′ = F 이고 φ′ = φ 이면 θ 는 무엇인가?]
$\theta_A = \varphi_{A,F(A)}^{-1}(\eta_A)$이고, 단위의 정의 $\eta_A = \varphi_{A,F(A)}(1_{F(A)})$에 의해 $\theta_A = 1_{F(A)}$입니다. 곧 $\theta$는 항등 자연 변환 $1_F$입니다. $G(1_{F(A)}) \circ \eta_A = \eta_A$이므로 (1)의 조건도 직접 확인됩니다.
:::

:::check[같은 F 와 G 사이의 두 수반 φ, φ′ 에 (1)을 쓰면 무엇을 알 수 있는가?]
$F' = F$로 두면 (1)은 $G(\theta_A) \circ \eta_A = \eta'_A$인 자연 동형 $\theta : F \to F$를 주고, (2)에 의해 $\varphi'_{A,B}(g) = \varphi_{A,B}(g \circ \theta_A)$입니다. 곧 같은 두 함자 사이의 수반은 모두 하나의 수반 $\varphi$에서 $F$에서 $F$로의 자연 동형으로 옮겨 얻습니다. $\theta$가 항등 자연 변환이 아니면, $1_F$도 (2)의 식을 만족할 경우 (2)의 유일성에 어긋나므로 $\varphi' \ne \varphi$입니다. 단위가 같으면 (1)의 유일성에 의해 $\theta = 1_F$이고 $\varphi' = \varphi$입니다.
:::
