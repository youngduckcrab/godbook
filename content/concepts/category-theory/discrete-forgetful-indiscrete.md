---
title: 이산위상 ⊣ 망각 ⊣ 밀착위상
title_en: Discrete ⊣ Forgetful ⊣ Indiscrete
aliases: [이산위상 함자, 밀착위상 함자, 위상공간의 망각 함자의 수반, discrete space functor, indiscrete space functor, D ⊣ U ⊣ I]
kind: theorem
field: category-theory
msc: ["18A40"]
level: undergrad
summary: 집합에 이산위상을 주는 함자 D 와 밀착위상을 주는 함자 I 는 위상공간의 망각 함자 U 의 왼쪽 수반 함자와 오른쪽 수반 함자이다. 짝은 같은 함수를 연속함수와 함수로 번갈아 보는 것이고, 단위와 쌍대단위의 한쪽 성분은 항등사상, 다른 쪽은 항등함수가 주는 연속함수이다. 그래서 D 와 I 는 충실하고 충만하며, U 는 극한과 쌍대극한을 모두 지키고, U 가 충만한 것은 정확히 𝔘 에 서로 다른 두 원소가 없을 때이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, power-set, finite-set, number-of-elements-is-unique, number-of-functions, category, isomorphism-in-a-category, categories-of-structures, isomorphisms-of-structures, functor, examples-of-functors, faithful-and-full-functor, initial-and-terminal-objects, cone-and-limit, colimits-coequalizers-pushouts, adjunction, unit-counit-and-triangle-identities, reflective-subcategory, adjoints-preserve-limits, topological-space, topology-examples, continuous-map, homeomorphism]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 서론(Introduction), Example 0.5, p.4 (bct.txt:295–322), 서론의 연습문제 0.10, p.7 (bct.txt:486–488). 2.1절 Definition and examples, Example 2.1.5, p.47 (bct.txt:2243–2251). 3.2절 Small and large categories, 연습문제 3.2.16, p.78 (bct.txt:3609–3610). 4.1절 Definitions and examples, Example 4.1.12, p.87 (bct.txt:3970–3972). 5.3절 Interactions between functors and limits, Example 5.3.2, p.137 (bct.txt:6282–6284). 6.3절 Interactions between adjoint functors and limits, 연습문제 6.3.21(b), p.167 (bct.txt:7696–7697)
    checked: original
    note: "(2)와 (3)은 출처 Example 2.1.5(p.47)의 'There are adjunctions D ⊣ U ⊣ I' 이다. 출처는 그 자리에서 U, D, I 가 무엇인지만 적고 수반임을 확인하지 않으며, 'indiscrete', 'discrete topolog', 'discrete space', 'discrete' 로 책 전체를 찾아도 이 수반을 확인하는 곳은 없다(2.1절의 연습문제 2.1.12–2.1.17 에도 없다). 이 항목은 짝 φ, ψ 를 적어 자연성을 직접 확인하고 단위와 쌍대단위를 계산했으며, (4)와 (5)는 7단원의 판정과 보존 정리를 이 수반에 쓴 것이다. (5)는 출처 Example 5.3.2(p.137) 'The forgetful functor U : Top → Set preserves both limits and colimits. (As we will see, this follows from the fact that U has adjoints on both sides.)' 와 같은 결론과 같은 근거이다. 출처 Example 0.5(p.4)는 이산공간 D(S) 와 i : S → D(S) 의 보편 성질을 적고, 이산위상을 밀착위상으로 바꾸면 그 성질이 거짓이 된다고 하며 'all maps out of a discrete space are continuous' 라고 요약한다. 반례 '밀착위상 자리에 이산위상을 둔 짝'은 그 말을 수반의 꼴로 본 것이다. 서론의 연습문제 0.10(p.7)은 밀착공간 I(S) 의 보편 성질을 찾으라고 하고, (3)의 짝이 그 답의 꼴이다. 출처 Example 4.1.12(p.87)는 Example 2.1.5 의 D 가 D(1) ≅ 1 을 만족한다고 적는데, 확인 질문 'D 는 𝐒𝐞𝐭_𝔘 의 끝 대상을 끝 대상으로 보내는가?'는 같은 사실을 묻는다. 연습문제 3.2.16(p.78)은 작은 범주의 대상 집합 함자 O : Cat → Set 에 대해 같은 꼴의 수반 사슬 C ⊣ D ⊣ O ⊣ I 를 만들게 하고, 연습문제 6.3.21(b)(p.167)는 그 사슬이 더 늘어나지 않음을 보이게 한다. 출처의 Set 과 Top 은 이 강의의 약속대로 𝐒𝐞𝐭_𝔘 와 𝐓𝐨𝐩_𝔘 로 바꿨다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 항등 함자, 함자의 합성은 [[functor|함자]]의 것이고, 충실한 함자와 충만한 함자는 [[faithful-and-full-functor|충실한 함자와 충만한 함자]]의 것이다. 세쌍 $(S, T, f)$, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 망각 함자는 [[examples-of-functors|함자의 예]]의 (2)의 것이다. 시작 대상과 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이고, 도식, 극한, 쌍대극한, 뿔 $p$를 함자로 옮긴 $Gp$는 [[cone-and-limit|도식·뿔·극한]]과 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 것이다. 수반과 $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 단위와 쌍대단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 것이다. 이산위상과 밀착위상은 [[topology-examples|위상의 예]]의 (1), (2)의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 항등함수 $i_X$는 [[inverse-function|역관계와 역함수]]의 것이다.

아래에서 $\mathfrak{U}$는 집합이고 $U : \mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$는 망각 함자이다. 곧 $U((X, \mathcal{T})) = X$이고, 사상 $((X, \mathcal{T}), (Y, \mathcal{T}'), f)$에 대하여 $U(((X, \mathcal{T}), (Y, \mathcal{T}'), f)) = (X, Y, f)$이다.

**이산위상 함자와 밀착위상 함자.** $A \subseteq \mathfrak{U}$이면 $D(A) = (A, \mathscr{P}(A))$, $I(A) = (A, \{\emptyset, A\})$로 둔다. $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, B, f)$에 대하여 $D((A, B, f)) = (D(A), D(B), f)$, $I((A, B, f)) = (I(A), I(B), f)$로 둔다.

다음이 성립한다.

1. (함자) $D$와 $I$는 함자 $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Top}_{\mathfrak{U}}$이고, $U \circ D$와 $U \circ I$는 둘 다 항등 함자 $1_{\mathbf{Set}_{\mathfrak{U}}}$이다.
2. ($D \dashv U$) $A \subseteq \mathfrak{U}$이고 $(X, \mathcal{T})$가 $\mathbf{Top}_{\mathfrak{U}}$의 대상이라 하자. $(D(A), (X, \mathcal{T}), f)$에서의 값이 $(A, X, f)$인 함수
   $$
   \begin{aligned}
   \varphi_{A, (X, \mathcal{T})} :\ &\mathbf{Top}_{\mathfrak{U}}(D(A), (X, \mathcal{T})) \\
   &\to \mathbf{Set}_{\mathfrak{U}}(A, X)
   \end{aligned}
   $$
   는 전단사이고, 이렇게 정한 $\varphi$는 $D$와 $U$ 사이의 수반이다. 따라서 $D \dashv U$이다. 이 수반의 단위의 성분은 $\eta_A = 1_A$이고, 쌍대단위의 성분은 $\varepsilon_{(X, \mathcal{T})} = (D(X), (X, \mathcal{T}), i_X)$이다.
3. ($U \dashv I$) $(X, \mathcal{T})$가 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고 $B \subseteq \mathfrak{U}$라 하자. $(X, B, f)$에서의 값이 $((X, \mathcal{T}), I(B), f)$인 함수
   $$
   \begin{aligned}
   \psi_{(X, \mathcal{T}), B} :\ &\mathbf{Set}_{\mathfrak{U}}(X, B) \\
   &\to \mathbf{Top}_{\mathfrak{U}}((X, \mathcal{T}), I(B))
   \end{aligned}
   $$
   는 전단사이고, 이렇게 정한 $\psi$는 $U$와 $I$ 사이의 수반이다. 따라서 $U \dashv I$이다. 이 수반의 단위의 성분은 $\eta'_{(X, \mathcal{T})} = ((X, \mathcal{T}), I(X), i_X)$이고, 쌍대단위의 성분은 $\varepsilon'_B = 1_B$이다.
4. (충실하고 충만한 함자)
   - (i) $D$와 $I$는 충실하고 충만하다. $U$는 충실하다.
   - (ii) $\varepsilon_{(X, \mathcal{T})}$가 동형사상인 것은 정확히 $\mathcal{T} = \mathscr{P}(X)$일 때이고, $\eta'_{(X, \mathcal{T})}$가 동형사상인 것은 정확히 $\mathcal{T} = \{\emptyset, X\}$일 때이다.
   - (iii) $U$가 충만한 것은 정확히 $\mathfrak{U}$에 서로 다른 두 원소가 없을 때이다.
5. (극한과 쌍대극한) $\mathscr{I}$가 범주이고 $E : \mathscr{I} \to \mathbf{Top}_{\mathfrak{U}}$가 도식이라 하자. $(L, p)$가 $E$의 극한이면 $(U(L), Up)$는 $U \circ E$의 극한이고, $(C, c)$가 $E$의 쌍대극한이면 $(U(C), Uc)$는 $U \circ E$의 쌍대극한이다. 여기서 $Uc$는 $i$에서의 값이 $U(c_i)$인 함수이다. 또 $D(\emptyset) = (\emptyset, \{\emptyset\})$은 $\mathbf{Top}_{\mathfrak{U}}$의 시작 대상이고, $u \in \mathfrak{U}$이면 $I(\{u\}) = (\{u\}, \{\emptyset, \{u\}\})$는 $\mathbf{Top}_{\mathfrak{U}}$의 끝 대상이다.
:::

:::english
Let $\mathfrak{U}$ be a set and $U : \mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$ the forgetful functor. For $A \subseteq \mathfrak{U}$ put $D(A) = (A, \mathscr{P}(A))$ and $I(A) = (A, \{\emptyset, A\})$, and send a map $(A, B, f)$ to $(D(A), D(B), f)$ and $(I(A), I(B), f)$. Then: (1) $D$ and $I$ are functors $\mathbf{Set}_{\mathfrak{U}} \to \mathbf{Top}_{\mathfrak{U}}$ and $U \circ D = U \circ I = 1_{\mathbf{Set}_{\mathfrak{U}}}$. (2) Sending $(D(A), (X, \mathcal{T}), f)$ to $(A, X, f)$ is a bijection $\varphi_{A,(X,\mathcal{T})}$, and $\varphi$ is an adjunction between $D$ and $U$, so $D \dashv U$; its unit has components $\eta_A = 1_A$ and its counit has components $\varepsilon_{(X,\mathcal{T})} = (D(X), (X, \mathcal{T}), i_X)$. (3) Sending $(X, B, f)$ to $((X, \mathcal{T}), I(B), f)$ is a bijection $\psi_{(X,\mathcal{T}),B}$, and $\psi$ is an adjunction between $U$ and $I$, so $U \dashv I$; its unit has components $\eta'_{(X,\mathcal{T})} = ((X, \mathcal{T}), I(X), i_X)$ and its counit has components $\varepsilon'_B = 1_B$. (4) (i) $D$ and $I$ are full and faithful, and $U$ is faithful. (ii) $\varepsilon_{(X,\mathcal{T})}$ is an isomorphism exactly when $\mathcal{T} = \mathscr{P}(X)$, and $\eta'_{(X,\mathcal{T})}$ is an isomorphism exactly when $\mathcal{T} = \{\emptyset, X\}$. (iii) $U$ is full exactly when $\mathfrak{U}$ does not have two distinct elements. (5) For a category $\mathscr{I}$ and a diagram $E : \mathscr{I} \to \mathbf{Top}_{\mathfrak{U}}$, if $(L, p)$ is a limit of $E$ then $(U(L), Up)$ is a limit of $U \circ E$, and if $(C, c)$ is a colimit of $E$ then $(U(C), Uc)$ is a colimit of $U \circ E$, where $Uc$ has value $U(c_i)$ at $i$. Moreover $D(\emptyset) = (\emptyset, \{\emptyset\})$ is an initial object of $\mathbf{Top}_{\mathfrak{U}}$, and for $u \in \mathfrak{U}$ the space $I(\{u\}) = (\{u\}, \{\emptyset, \{u\}\})$ is a terminal object of $\mathbf{Top}_{\mathfrak{U}}$.
:::

## 직관

집합 $A$에 위상을 주어 공간으로 만드는 가장 "넉넉한" 방법은 모든 부분집합을 열린집합으로 삼는 이산위상이고, 가장 "인색한" 방법은 $\emptyset$과 $A$만 열린집합으로 삼는 밀착위상입니다. 이산공간에서 나가는 함수는 무엇이든 연속이므로, $D(A)$에서 공간 $(X, \mathcal{T})$로 가는 연속함수는 $A$에서 $X$로 가는 함수와 똑같은 것입니다. 이것이 $D \dashv U$입니다. 밀착공간으로 들어가는 함수도 무엇이든 연속이므로, 같은 까닭으로 $U \dashv I$입니다.

짝을 지어 주는 일은 같은 함수 $f$를 "연속함수로 볼지, 그냥 함수로 볼지"를 바꾸는 것뿐이어서 자연성의 두 식은 함수의 합성을 그대로 적은 것이 됩니다. 그 대가로 단위나 쌍대단위의 한쪽은 항등사상이 되고, 다른 쪽은 항등함수 $i_X$를 서로 다른 두 위상 사이의 연속함수로 본 것이 됩니다. 이 다른 쪽이 동형사상인 것은 두 위상이 같을 때뿐이므로, (4)의 (ii)는 "공간이 이미 이산공간(밀착공간)인가"를 묻는 것입니다.

## 증명

:::idea
(1)은 함자의 예의 (1)에 연속함수의 두 사실(이산공간에서 나가는 함수, 밀착공간으로 들어가는 함수)을 넣으면 됩니다. (2)와 (3)은 짝을 직접 적어 전단사와 두 자연성을 확인하고, 정의대로 단위와 쌍대단위를 계산합니다. (4)는 반사 부분범주 항목의 판정 (1)의 (iii), (2)의 (iii)에 그 성분이 언제 위상동형사상인지를 넣고, (5)는 오른쪽 수반 함자와 왼쪽 수반 함자의 보존 정리를 씁니다.
:::

:::proof
[[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Set}_{\mathfrak{U}}(A, B)$는 $f : A \to B$가 함수인 세쌍 $(A, B, f)$ 전체이고, $\mathbf{Top}_{\mathfrak{U}}((X, \mathcal{T}), (Y, \mathcal{T}'))$은 $f : (X, \mathcal{T}) \to (Y, \mathcal{T}')$이 연속함수인 세쌍 $((X, \mathcal{T}), (Y, \mathcal{T}'), f)$ 전체이다. 합성은 함수의 합성으로, 항등사상은 항등함수로 주어진다. 아래에서 이것을 따로 밝히지 않고 쓴다.

**(1)** $A \subseteq \mathfrak{U}$이면 [[topology-examples|위상의 예]]의 (1), (2)에 의해 $\mathscr{P}(A)$와 $\{\emptyset, A\}$는 $A$ 위의 위상이므로 $D(A)$와 $I(A)$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고, 그 바탕 집합은 $A$이다. $(A, B, f)$가 $\mathbf{Set}_{\mathfrak{U}}$의 사상이면 [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 $f : D(A) \to D(B)$는 연속이고, (4)에 의해 $f : I(A) \to I(B)$도 연속이다. 따라서 $(D(A), D(B), f)$와 $(I(A), I(B), f)$는 $\mathbf{Top}_{\mathfrak{U}}$의 사상이다. $\mathbf{Set}_{\mathfrak{U}}$와 $\mathbf{Top}_{\mathfrak{U}}$는 집합·군·위상공간의 범주의 구성으로 정한 범주이므로, [[examples-of-functors|함자의 예]]의 (1)에 의해 $D$와 $I$는 함자이다.

$A \subseteq \mathfrak{U}$이면 $U(D(A)) = A$이고, 사상 $(A, B, f)$에 대하여 $U(D((A, B, f))) = U((D(A), D(B), f)) = (A, B, f)$이다. 따라서 $U \circ D$의 두 함수는 항등함수이고, $U \circ D = 1_{\mathbf{Set}_{\mathfrak{U}}}$이다. $U \circ I$도 같은 계산으로 항등 함자이다.

**(2)** 전단사: $(D(A), (X, \mathcal{T}), f)$가 사상이면 $f$는 $A$에서 $X$로의 함수이므로 $(A, X, f) \in \mathbf{Set}_{\mathfrak{U}}(A, X)$이다. 거꾸로 $(A, X, f) \in \mathbf{Set}_{\mathfrak{U}}(A, X)$이면 [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 $f : D(A) \to (X, \mathcal{T})$는 연속이므로 $(D(A), (X, \mathcal{T}), f)$는 사상이다. $(A, X, f)$를 $(D(A), (X, \mathcal{T}), f)$로 보내는 함수와 $\varphi_{A,(X,\mathcal{T})}$는 서로의 역함수이므로 $\varphi_{A,(X,\mathcal{T})}$는 전단사이다.

$B$에 대한 자연성: $g = (D(A), (X, \mathcal{T}), f)$이고 $q = ((X, \mathcal{T}), (Y, \mathcal{T}'), h)$가 사상이면 $q \circ g = (D(A), (Y, \mathcal{T}'), h \circ f)$이므로
$$
\begin{aligned}
&\varphi_{A,(Y,\mathcal{T}')}(q \circ g) \\
&\quad = (A, Y, h \circ f) \\
&\quad = (X, Y, h) \circ (A, X, f) \\
&\quad = U(q) \circ \varphi_{A,(X,\mathcal{T})}(g)
\end{aligned}
$$
이다. $A$에 대한 자연성: $p = (A', A, k)$가 $\mathbf{Set}_{\mathfrak{U}}$의 사상이면 $g \circ D(p) = (D(A), (X, \mathcal{T}), f) \circ (D(A'), D(A), k) = (D(A'), (X, \mathcal{T}), f \circ k)$이므로
$$
\begin{aligned}
&\varphi_{A',(X,\mathcal{T})}(g \circ D(p)) \\
&\quad = (A', X, f \circ k) \\
&\quad = (A, X, f) \circ (A', A, k) \\
&\quad = \varphi_{A,(X,\mathcal{T})}(g) \circ p
\end{aligned}
$$
이다. 따라서 $\varphi$는 $D$와 $U$ 사이의 수반이다.

[[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]]의 정의에 의해 $\eta_A = \varphi_{A,D(A)}(1_{D(A)}) = \varphi_{A,D(A)}((D(A), D(A), i_A)) = (A, A, i_A) = 1_A$이다. $U((X, \mathcal{T})) = X$이고 $1_X = (X, X, i_X)$이므로 $\varepsilon_{(X,\mathcal{T})} = \varphi_{X,(X,\mathcal{T})}^{-1}((X, X, i_X)) = (D(X), (X, \mathcal{T}), i_X)$이다.

**(3)** 전단사: $(X, B, f) \in \mathbf{Set}_{\mathfrak{U}}(X, B)$이면 [[continuous-map|위상공간 사이의 연속함수]]의 (4)에 의해 $f : (X, \mathcal{T}) \to I(B)$는 연속이므로 $((X, \mathcal{T}), I(B), f)$는 사상이다. 거꾸로 $((X, \mathcal{T}), I(B), f)$가 사상이면 $f$는 $X$에서 $B$로의 함수이다. $((X, \mathcal{T}), I(B), f)$를 $(X, B, f)$로 보내는 함수와 $\psi_{(X,\mathcal{T}),B}$는 서로의 역함수이므로 $\psi_{(X,\mathcal{T}),B}$는 전단사이다.

$B$에 대한 자연성: $g = (X, B, f)$이고 $q = (B, B', h)$이면 $q \circ g = (X, B', h \circ f)$이고 $I(q) = (I(B), I(B'), h)$이므로
$$
\begin{aligned}
&\psi_{(X,\mathcal{T}),B'}(q \circ g) \\
&\quad = ((X, \mathcal{T}), I(B'), h \circ f) \\
&\quad = I(q) \circ \psi_{(X,\mathcal{T}),B}(g)
\end{aligned}
$$
이다. $A$에 대한 자연성: $p = ((X', \mathcal{T}'), (X, \mathcal{T}), k)$가 $\mathbf{Top}_{\mathfrak{U}}$의 사상이면 $U(p) = (X', X, k)$이고 $g \circ U(p) = (X', B, f \circ k)$이므로
$$
\begin{aligned}
&\psi_{(X',\mathcal{T}'),B}(g \circ U(p)) \\
&\quad = ((X', \mathcal{T}'), I(B), f \circ k) \\
&\quad = \psi_{(X,\mathcal{T}),B}(g) \circ p
\end{aligned}
$$
이다. 따라서 $\psi$는 $U$와 $I$ 사이의 수반이다.

단위는 $\eta'_{(X,\mathcal{T})} = \psi_{(X,\mathcal{T}),X}(1_X) = \psi_{(X,\mathcal{T}),X}((X, X, i_X)) = ((X, \mathcal{T}), I(X), i_X)$이다. $U(I(B)) = B$이고 $1_{I(B)} = (I(B), I(B), i_B)$이므로 쌍대단위는 $\varepsilon'_B = \psi_{I(B),B}^{-1}((I(B), I(B), i_B)) = (B, B, i_B) = 1_B$이다.

**(4)** (i) 항등사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 정의에 의해 동형사상이다. (2)에서 $D \dashv U$의 단위의 성분 $1_A$가 모두 동형사상이므로 [[reflective-subcategory|반사 부분범주]]의 (2)의 (iii)에 의해 왼쪽 수반 함자 $D$는 충실하고 충만하다. (3)에서 $U \dashv I$의 쌍대단위의 성분 $1_B$가 모두 동형사상이므로 같은 항목의 (1)의 (iii)에 의해 오른쪽 수반 함자 $I$는 충실하고 충만하다. $U$는 $\mathbf{Top}_{\mathfrak{U}}((X, \mathcal{T}), (Y, \mathcal{T}'))$의 원소 $((X, \mathcal{T}), (Y, \mathcal{T}'), f)$를 $(X, Y, f)$로 보내므로, 그 값이 같은 두 사상은 셋째 성분이 같고 따라서 같다. 곧 $U$는 충실하다.

(ii) [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (5)에 의해 $\varepsilon_{(X,\mathcal{T})}$가 동형사상인 것은 정확히 $i_X : (X, \mathscr{P}(X)) \to (X, \mathcal{T})$가 [[homeomorphism|위상동형사상]]일 때이다. $i_X$는 전단사이고 그 역함수는 $i_X$이며, (2)에서 본 대로 $i_X : (X, \mathscr{P}(X)) \to (X, \mathcal{T})$는 연속이다. 따라서 이것이 위상동형사상인 것은 정확히 $i_X : (X, \mathcal{T}) \to (X, \mathscr{P}(X))$가 연속일 때이고, [[continuous-map|위상공간 사이의 연속함수]]의 (5)에 의해 그것은 정확히 $\mathscr{P}(X) \subseteq \mathcal{T}$일 때이다. $\mathcal{T} \subseteq \mathscr{P}(X)$는 [[topological-space|위상공간]]의 정의에서 늘 성립하므로 이 조건은 $\mathcal{T} = \mathscr{P}(X)$와 같다.

같은 방법으로 $\eta'_{(X,\mathcal{T})}$가 동형사상인 것은 정확히 $i_X : (X, \mathcal{T}) \to (X, \{\emptyset, X\})$가 위상동형사상일 때이고, 이 함수는 (3)에서 본 대로 연속이므로 그것은 정확히 $i_X : (X, \{\emptyset, X\}) \to (X, \mathcal{T})$가 연속일 때, 곧 연속함수의 (5)에 의해 $\mathcal{T} \subseteq \{\emptyset, X\}$일 때이다. 위상의 정의에서 $\emptyset \in \mathcal{T}$이고 $X \in \mathcal{T}$이므로 이 조건은 $\mathcal{T} = \{\emptyset, X\}$와 같다.

(iii) (i)에서 $U$는 충실하므로, $U$가 충만한 것은 정확히 $U$가 충실하고 충만할 때이고, $U$는 $D \dashv U$의 오른쪽 수반 함자이므로 [[reflective-subcategory|반사 부분범주]]의 (1)의 (iii)에 의해 그것은 정확히 모든 대상 $(X, \mathcal{T})$에서 $\varepsilon_{(X,\mathcal{T})}$가 동형사상일 때, 곧 (ii)에 의해 $\mathbf{Top}_{\mathfrak{U}}$의 모든 대상 $(X, \mathcal{T})$에서 $\mathcal{T} = \mathscr{P}(X)$일 때이다.

$\mathfrak{U}$에 서로 다른 두 원소가 없다고 하자. $(X, \mathcal{T})$가 대상이면 $X \subseteq \mathfrak{U}$에도 서로 다른 두 원소가 없다. $X \ne \emptyset$이면 $p \in X$를 하나 두었을 때 모든 $x \in X$가 $p$와 같으므로 $X = \{p\}$이다. 따라서 [[topology-examples|위상의 예]]의 (3)에 의해 $\mathscr{P}(X) = \{\emptyset, X\}$이다. 위상의 정의에서 $\{\emptyset, X\} \subseteq \mathcal{T} \subseteq \mathscr{P}(X)$이므로 $\mathcal{T} = \mathscr{P}(X)$이다. 그러므로 $U$는 충만하다.

거꾸로 $a, b \in \mathfrak{U}$이고 $a \ne b$라 하자. $X = \{a, b\}$로 두면 $(X, \{\emptyset, X\})$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고, 위상의 예의 (3)에 의해 $\{a\} \in \mathscr{P}(X)$이지만 $\{a\} \notin \{\emptyset, X\}$이므로 $\{\emptyset, X\} \ne \mathscr{P}(X)$이다. 따라서 $U$는 충만하지 않다.

**(5)** $U$는 $D \dashv U$의 오른쪽 수반 함자이므로 [[adjoints-preserve-limits|오른쪽 수반 함자는 극한을 지킨다]]의 (2)에 의해 $(U(L), Up)$는 $U \circ E$의 극한이다. $U$는 $U \dashv I$의 왼쪽 수반 함자이므로 같은 항목의 (4)에 의해 $(U(C), Uc)$는 $U \circ E$의 쌍대극한이다.

[[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (i)에 의해 $\emptyset$은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이다. $D$는 왼쪽 수반 함자이므로 보존 정리의 (4)에 의해 $D(\emptyset) = (\emptyset, \mathscr{P}(\emptyset)) = (\emptyset, \{\emptyset\})$은 시작 대상이다. $u \in \mathfrak{U}$이면 같은 항목의 (5)의 (ii)에 의해 $\{u\}$는 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상이고, $I$는 오른쪽 수반 함자이므로 보존 정리의 (3)에 의해 $I(\{u\})$는 끝 대상이다.
:::

## 예시와 반례

:::example[원소 둘인 집합 위의 세 위상]
$a$와 $b$가 $\mathfrak{U}$의 서로 다른 원소이고 $X = \{a, b\}$라 합시다. [[topology-examples|위상의 예]]의 (7)에 의해 $\mathcal{T}_0 = \{\emptyset, \{a\}, X\}$는 $X$ 위의 위상이고, $\mathscr{P}(X)$, $\mathcal{T}_0$, $\{\emptyset, X\}$는 서로 다른 세 위상입니다. (4)의 (ii)에 의해 $D \dashv U$의 쌍대단위의 성분 $\varepsilon_{(X,\mathcal{T})}$가 동형사상인 것은 이 셋 가운데 $\mathcal{T} = \mathscr{P}(X)$일 때뿐이고, $U \dashv I$의 단위의 성분 $\eta'_{(X,\mathcal{T})}$가 동형사상인 것은 $\mathcal{T} = \{\emptyset, X\}$일 때뿐입니다. $\mathcal{T}_0$에서는 둘 다 동형사상이 아닙니다.

$U$가 충만하지 않다는 것도 여기서 보입니다. $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(X, X, i_X)$를 $U$의 값으로 갖는 $\mathbf{Top}_{\mathfrak{U}}((X, \mathcal{T}_0), (X, \mathscr{P}(X)))$의 원소는 $((X, \mathcal{T}_0), (X, \mathscr{P}(X)), i_X)$뿐인데, $i_X^{-1}(\{b\}) = \{b\} \notin \mathcal{T}_0$이므로 $i_X : (X, \mathcal{T}_0) \to (X, \mathscr{P}(X))$는 연속이 아니어서 이 세쌍은 사상이 아닙니다.
:::

:::counterexample[밀착위상 자리에 이산위상을 둔 짝]
$\mathfrak{U}$에 서로 다른 두 원소가 있으면, $U \dashv I$에서 $I$를 $D$로 바꾼 것은 수반이 되지 않습니다. $a \ne b$인 $a, b \in \mathfrak{U}$를 잡고 $X = \{a, b\}$라 합시다. $U$와 $D$ 사이의 수반 $\chi$가 있다면 $\chi_{I(X), X}$는 $\mathbf{Set}_{\mathfrak{U}}(U(I(X)), X) = \mathbf{Set}_{\mathfrak{U}}(X, X)$에서 $\mathbf{Top}_{\mathfrak{U}}(I(X), D(X))$로의 전단사여야 합니다.

앞의 집합은 세쌍 $(X, X, f)$ 전체이므로 $X$에서 $X$로의 함수 전체와 하나씩 짝지어지고, [[number-of-functions|함수의 개수]]의 (3)에 의해 원소가 $2^2 = 4$개입니다. 뒤의 집합에서 $f : I(X) \to D(X)$가 연속이면 $f^{-1}(\{a\})$가 $\{\emptyset, X\}$의 원소이므로 $f$는 $X$ 전체를 $a$로 보내거나 $b$로 보냅니다. 거꾸로 두 상수함수는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이므로 뒤의 집합은 원소가 $2$개입니다. [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (2)에 의해 원소가 $4$개인 집합과 $2$개인 집합 사이에는 전단사가 없으므로, $U$와 $D$ 사이의 수반은 없습니다. 이산위상은 "나가는 함수"를, 밀착위상은 "들어오는 함수"를 모두 연속으로 만들기 때문에 자리가 바뀌면 안 됩니다.
:::

## 확인 질문

:::check[𝔘 = ∅ 이면 D, U, I 는 무엇인가?]
[[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$은 대상 $\emptyset$과 사상 $(\emptyset, \emptyset, \emptyset)$ 하나씩인 범주이고, $\mathbf{Top}_{\emptyset}$은 대상 $(\emptyset, \{\emptyset\})$ 하나와 사상 하나인 범주입니다. $\mathscr{P}(\emptyset) = \{\emptyset\} = \{\emptyset, \emptyset\}$이므로 $D(\emptyset) = I(\emptyset) = (\emptyset, \{\emptyset\})$이고, 하나뿐인 사상끼리 서로 보내므로 $D = I$이며 $D \circ U$와 $U \circ D$는 둘 다 항등 함자입니다. 이것은 (4)의 (iii)과도 맞습니다. $\emptyset$에는 서로 다른 두 원소가 없으므로 $U$는 충만합니다.
:::

:::check[D 는 𝐒𝐞𝐭_𝔘 의 끝 대상을 끝 대상으로 보내는가?]
보냅니다. $\mathfrak{U} \ne \emptyset$이면 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상은 정확히 원소가 하나인 부분집합 $\{u\}$입니다. [[topology-examples|위상의 예]]의 (3)에 의해 $\{u\}$ 위의 이산위상과 밀착위상은 같으므로 $D(\{u\}) = I(\{u\})$이고, 이것은 (5)에 의해 끝 대상입니다. $\mathfrak{U} = \emptyset$이면 앞의 확인 질문대로 $\mathbf{Top}_{\emptyset}$에는 대상과 사상이 하나씩뿐이므로 $D(\emptyset)$은 끝 대상입니다. 이 답에는 $D$가 왼쪽 수반 함자라는 것을 쓰지 않고 위상의 예의 (3)을 썼습니다.
:::
