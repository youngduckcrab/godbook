---
title: 오른쪽 수반 함자는 극한을 지킨다
title_en: Right Adjoints Preserve Limits
aliases: [수반 함자와 극한, 왼쪽 수반 함자는 쌍대극한을 지킨다, 오른쪽 수반 함자는 끝 대상을 지킨다, 왼쪽 수반 함자는 시작 대상을 지킨다, right adjoints preserve limits, left adjoints preserve colimits]
kind: theorem
field: category-theory
msc: ["18A40", "18A30"]
level: undergrad
summary: 수반 F ⊣ G 의 짝을 성분마다 쓰면 꼭짓점이 F(A) 인 도식 D 위의 뿔과 꼭짓점이 A 인 G∘D 위의 뿔이 일대일로 대응한다. 이것으로 D 의 극한 (L, p) 를 G 로 옮긴 (G(L), Gp) 가 G∘D 의 극한임을 보인다. 그래서 오른쪽 수반 함자는 모든 모양의 극한과 끝 대상을 지키고, 쌍대로 왼쪽 수반 함자는 쌍대극한과 시작 대상을 지킨다. 반사 부분범주의 극한은 큰 범주에서도 극한이다.
requires: [function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, inverse-function, set, subset, power-set, family-of-sets, image-and-preimage, partial-order, bounds-in-a-partially-ordered-set, category, opposite-and-product-category, initial-and-terminal-objects, functor, subcategory, preorder, small-categories-as-structures, examples-of-functors, product-in-a-category, products-in-ordered-sets, cone-and-limit, colimits-coequalizers-pushouts, adjunction, galois-connection, reflective-subcategory]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 6.3절 Interactions between adjoint functors and limits, Theorem 6.3.1과 식 (6.13)–(6.16), p.158 (bct.txt:7253–7275), Example 6.3.5, p.159 (bct.txt:7304–7313), p.159 (bct.txt:7336–7338). 2.2절 Adjunctions via units and counits, 연습문제 2.2.13, p.57 (bct.txt:2692–2703). 2.1절 Definition and examples, 연습문제 2.1.15, p.50 (bct.txt:2362–2367)
    checked: original
    note: "(2)와 (4)는 출처 Theorem 6.3.1(p.158) 'Then F preserves colimits and G preserves limits' 이다. 출처는 쌍대극한 쪽을 'By duality' 로 넘기고, 극한 쪽을 사상 집합의 동형 (6.13)–(6.16)의 사슬 A(A, G lim D) ≅ B(F(A), lim D) ≅ lim B(F(A), D) ≅ lim A(A, G ∘ D) ≅ Cone(A, G ∘ D) 로 증명한다. 둘째 동형은 표현가능 함자가 극한을 지킨다는 것(Proposition 6.2.2), 넷째는 Lemma 6.2.1 이다. 이 항목은 그 사슬의 둘째·넷째 단계를 거치지 않고, 뿔을 성분마다 짝짓는 (1)의 전단사 Ψ_A 로 A(A, G(L)) 에서 Cn(A, G ∘ D) 로 가는 함수를 세 전단사의 합성으로 적어 증명했다. (3)과 (4)의 시작 대상 쪽은 출처 연습문제 2.1.15(p.50) 'Show that left adjoints preserve initial objects … Dually, show that right adjoints preserve terminal objects' 이고, 그 연습문제는 'In Section 6.3, we will see this as part of a bigger picture' 라고 적는다. 예시 '끝 대상을 지키지 않는 포함'의 발상(지키지 않으므로 수반 함자가 없다)은 출처 Example 6.3.5(p.159)가 체의 범주의 망각 함자에 쓰는 논법과 같다. 출처 p.159 는 갈루아 연결 항목의 (6)에 해당하는 Proposition 6.3.7 의 ⇒ 가 'immediate from Theorem 6.3.1' 이라고 적는다(bct.txt:7336–7338). 반례 '곱을 지키지 않는 왼쪽 수반 함자'의 상과 역상의 수반은 출처 연습문제 2.2.13(a)(p.57, bct.txt:2692–2703)의 역상 f* 와 그 왼쪽 수반이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 빈 범주는 [[category|범주]]의 것이고, 반대 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이며, 함자, 함자의 합성, $F^{\mathrm{op}}$, $D^{\mathrm{op}}$는 [[functor|함자]]의 것이다. 시작 대상과 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이다. 도식, 뿔, 꼭짓점, $\operatorname{Cn}(A, D)$, $f \circ g$, 극한, $\Phi_A$, $Gf$, "극한을 지킨다"는 [[cone-and-limit|도식·뿔·극한]]의 것이고, 쌍대뿔과 쌍대극한은 [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 것이다. 수반, $B$에 대한 자연성, $\varphi_{A,B}^{-1}$, $F \dashv G$는 [[adjunction|수반 함자]]의 것이고, 반사 부분범주와 쌍대반사 부분범주는 [[reflective-subcategory|반사 부분범주]]의 것이다.

아래에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{I}$는 범주이고 $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{A}$는 함자이며 $\varphi$는 $F$와 $G$ 사이의 수반이다. 다음이 성립한다.

1. (뿔을 짝짓기) $D : \mathscr{I} \to \mathscr{B}$가 도식이고 $A \in \operatorname{Ob}\mathscr{A}$라 하자. $f \in \operatorname{Cn}(F(A), D)$에 대하여 $i$에서의 값이 $\varphi_{A,D(i)}(f_i)$인 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$는 $\operatorname{Cn}(A, G \circ D)$의 원소이다. 이것을 $f$에서의 값으로 하는 함수
   $$
   \begin{aligned}
   \Psi_A :\ &\operatorname{Cn}(F(A), D) \\
   &\to \operatorname{Cn}(A, G \circ D)
   \end{aligned}
   $$
   는 전단사이고, 그 역함수는 $g$를 $i$에서의 값이 $\varphi_{A,D(i)}^{-1}(g_i)$인 함수로 보낸다. 또 $(L, p)$가 $D$ 위의 뿔이고 $h \in \mathscr{B}(F(A), L)$이면 $\Psi_A(p \circ h) = Gp \circ \varphi_{A,L}(h)$이다.
2. (오른쪽 수반 함자는 극한을 지킨다) $D : \mathscr{I} \to \mathscr{B}$가 도식이고 $(L, p)$가 $D$의 극한이면 $(G(L), Gp)$는 $G \circ D$의 극한이다. 따라서 $G$는 모든 범주 $\mathscr{I}$에 대해 모양 $\mathscr{I}$의 극한을 지킨다.
3. (끝 대상) $T$가 $\mathscr{B}$의 끝 대상이면 $G(T)$는 $\mathscr{A}$의 끝 대상이다.
4. (왼쪽 수반 함자는 쌍대극한을 지킨다) $D : \mathscr{I} \to \mathscr{A}$가 도식이고 $(C, c)$가 $D$의 쌍대극한이면, $i$에서의 값이 $F(c_i)$인 함수를 $Fc$로 쓸 때 $(F(C), Fc)$는 $F \circ D$의 쌍대극한이다. 또 $I$가 $\mathscr{A}$의 시작 대상이면 $F(I)$는 $\mathscr{B}$의 시작 대상이다.
5. (반사 부분범주의 극한) $\mathscr{S}$가 $\mathscr{A}$의 충만 부분범주이고 $D : \mathscr{I} \to \mathscr{S}$가 도식이라 하자.
   - (i) $\mathscr{S}$가 반사 부분범주이고 $(L, p)$가 $\mathscr{S}$에서 $D$의 극한이면, $(L, p)$는 $\mathscr{A}$에서 $I_{\mathscr{S}} \circ D$의 극한이다.
   - (ii) $\mathscr{S}$가 쌍대반사 부분범주이고 $(C, c)$가 $\mathscr{S}$에서 $D$의 쌍대극한이면, $(C, c)$는 $\mathscr{A}$에서 $I_{\mathscr{S}} \circ D$의 쌍대극한이다.
:::

:::english
Let $\varphi$ be an adjunction between $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$. Applying $\varphi$ componentwise gives a bijection between cones over a diagram $D$ in $\mathscr{B}$ with vertex $F(A)$ and cones over $G \circ D$ with vertex $A$. Consequently, if $(L, p)$ is a limit of $D$ then $(G(L), Gp)$ is a limit of $G \circ D$: right adjoints preserve all limits, in particular terminal objects. Dually, left adjoints preserve all colimits and initial objects. Limits in a reflective full subcategory are also limits in the ambient category, and colimits in a coreflective one are colimits there.
:::

## 직관

$D$의 극한 $(L, p)$는 "꼭짓점이 $B$인 $D$ 위의 뿔과 $B$에서 $L$로의 사상이 정확히 짝지어진다"는 성질입니다([[cone-and-limit|도식·뿔·극한]]의 (2)). 수반은 $F(A)$에서 나가는 사상과 $A$에서 $G$의 값으로 가는 사상을 짝지어 줍니다. 두 짝짓기를 이으면
$$
\begin{aligned}
&\mathscr{A}(A, G(L)) \\
&\quad \to \mathscr{B}(F(A), L) \\
&\quad \to \operatorname{Cn}(F(A), D) \\
&\quad \to \operatorname{Cn}(A, G \circ D)
\end{aligned}
$$
가 모두 전단사가 되고, 이것이 바로 $(G(L), Gp)$가 극한이라는 말입니다. 왼쪽 수반 함자 쪽은 반대 범주로 옮기면 같은 논법이 되어, 쌍대극한을 지킵니다.

준순서집합에서는 극한이 하한이므로, 이것은 [[galois-connection|갈루아 연결]]의 (6)에서 본 "오른쪽 함수는 하한을 지킨다"의 일반판입니다.

## 증명

:::idea
(1)은 $\varphi$의 $B$에 대한 자연성을 뿔의 성분마다 쓰는 것입니다. (2)는 $(G(L), Gp)$의 $\Phi_A$를 $\varphi^{-1}$, $(L, p)$의 $\Phi_{F(A)}$, (1)의 $\Psi_A$의 합성으로 적어 전단사임을 봅니다. (3)은 빈 모양의 극한입니다. (4)는 반대 범주로 옮겨 (2)를 씁니다. (5)는 포함 함자가 수반 함자라는 것에 (2), (4)를 씁니다.
:::

:::proof
**(1)** $f \in \operatorname{Cn}(F(A), D)$라 하고 $g_i = \varphi_{A,D(i)}(f_i)$로 두자. $f_i \in \mathscr{B}(F(A), D(i))$이므로 $g_i \in \mathscr{A}(A, G(D(i)))$이고, $G(D(i)) = (G \circ D)(i)$이다. $u \in \mathscr{I}(i, j)$이면 $\varphi$의 $B$에 대한 자연성(대상 $A$, $D(i)$, $D(j)$와 사상 $D(u)$에서)과 $f$의 뿔의 조건 $D(u) \circ f_i = f_j$에 의해
$$
\begin{aligned}
&(G \circ D)(u) \circ g_i \\
&\quad = G(D(u)) \circ \varphi_{A,D(i)}(f_i) \\
&\quad = \varphi_{A,D(j)}(D(u) \circ f_i) \\
&\quad = \varphi_{A,D(j)}(f_j) = g_j
\end{aligned}
$$
이다. 따라서 $g \in \operatorname{Cn}(A, G \circ D)$이다.

거꾸로 $g \in \operatorname{Cn}(A, G \circ D)$에 대하여 $f_i = \varphi_{A,D(i)}^{-1}(g_i)$로 두면 $f_i \in \mathscr{B}(F(A), D(i))$이고, $u \in \mathscr{I}(i, j)$이면 [[adjunction|수반 함자]]의 (2)의 (i)에 의해
$$
\begin{aligned}
&D(u) \circ f_i \\
&\quad = \varphi_{A,D(j)}^{-1}(G(D(u)) \circ g_i) \\
&\quad = \varphi_{A,D(j)}^{-1}(g_j) = f_j
\end{aligned}
$$
이므로 $f \in \operatorname{Cn}(F(A), D)$이다. 이 두 함수는 성분마다 $\varphi_{A,D(i)}$와 $\varphi_{A,D(i)}^{-1}$이고, 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$ 두 개는 모든 $i$에서 값이 같으면 같으므로 서로의 역함수이다. 따라서 $\Psi_A$는 전단사이다.

마지막 식: [[cone-and-limit|도식·뿔·극한]]의 (8)에 의해 $(G(L), Gp)$는 $G \circ D$ 위의 뿔이다. $i$마다 $\varphi$의 $B$에 대한 자연성(대상 $A$, $L$, $D(i)$와 사상 $p_i$에서)에 의해
$$
\begin{aligned}
\Psi_A(p \circ h)_i &= \varphi_{A,D(i)}(p_i \circ h) \\
&= G(p_i) \circ \varphi_{A,L}(h)
\end{aligned}
$$
이고, 이것은 $Gp \circ \varphi_{A,L}(h)$의 $i$에서의 값이다.

**(2)** [[cone-and-limit|도식·뿔·극한]]의 (8)에 의해 $(G(L), Gp)$는 $G \circ D$ 위의 뿔이다. 그 항목의 (2)의 함수를 뿔 $(L, p)$에 대해서는 $\Phi_B : \mathscr{B}(B, L) \to \operatorname{Cn}(B, D)$로, 뿔 $(G(L), Gp)$에 대해서는 $\Phi'_A : \mathscr{A}(A, G(L)) \to \operatorname{Cn}(A, G \circ D)$로 쓰자. $h' \in \mathscr{A}(A, G(L))$이고 $h = \varphi_{A,L}^{-1}(h')$이면 (1)에 의해
$$
\begin{aligned}
\Phi'_A(h') &= Gp \circ \varphi_{A,L}(h) \\
&= \Psi_A(p \circ h) \\
&= \Psi_A(\Phi_{F(A)}(h))
\end{aligned}
$$
이다. 따라서 $\Phi'_A = \Psi_A \circ \Phi_{F(A)} \circ \varphi_{A,L}^{-1}$이다. $(L, p)$가 극한이므로 같은 항목의 (2)에 의해 $\Phi_{F(A)}$는 전단사이고, $\varphi_{A,L}^{-1}$과 $\Psi_A$도 전단사이므로 [[composition-preserves-injectivity-and-surjectivity|합성이 단사와 전사를 보존한다는 것]]에 의해 $\Phi'_A$는 전단사이다. 이것이 모든 $A$에서 성립하므로 같은 항목의 (2)에 의해 $(G(L), Gp)$는 $G \circ D$의 극한이다. 마지막 문장은 "극한을 지킨다"의 정의(같은 항목의 (8))이다.

**(3)** $\mathscr{E}$를 빈 범주, $E : \mathscr{E} \to \mathscr{B}$를 하나뿐인 도식이라 하자. [[cone-and-limit|도식·뿔·극한]]의 (7)의 (ii)에 의해 $(T, \emptyset)$는 $E$의 극한이고, (2)에 의해 $(G(T), G\emptyset)$는 $G \circ E$의 극한이다. $G\emptyset$는 정의역이 $\operatorname{Ob}\mathscr{E} = \emptyset$인 함수이므로 $\emptyset$이고, $G \circ E$는 $\mathscr{E}$에서 $\mathscr{A}$로의 도식이다. 같은 항목의 (7)의 (ii)에 의해 $G(T)$는 $\mathscr{A}$의 끝 대상이다.

**(4)** [[adjunction|수반 함자]]의 (4)에 의해 $G^{\mathrm{op}} : \mathscr{B}^{\mathrm{op}} \to \mathscr{A}^{\mathrm{op}}$와 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$ 사이의 수반이 있고, 여기서 $F^{\mathrm{op}}$는 오른쪽 수반 함자이다. [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (1)에 의해 $(C, c)$는 $\mathscr{A}^{\mathrm{op}}$에서 $D^{\mathrm{op}}$의 극한이다. (2)를 이 수반에 쓰면 $(F^{\mathrm{op}}(C), F^{\mathrm{op}}c)$는 $\mathscr{B}^{\mathrm{op}}$에서 $F^{\mathrm{op}} \circ D^{\mathrm{op}}$의 극한이다. [[functor|함자]]의 (5)에 의해 $F^{\mathrm{op}}$, $D^{\mathrm{op}}$는 $F$, $D$와 같은 순서쌍이므로 $F^{\mathrm{op}}(C) = F(C)$, $F^{\mathrm{op}}c = Fc$이고, $F^{\mathrm{op}} \circ D^{\mathrm{op}}$는 $F \circ D$와 같은 순서쌍, 곧 $(F \circ D)^{\mathrm{op}}$이다. 다시 같은 항목의 (1)에 의해 $(F(C), Fc)$는 $F \circ D$의 쌍대극한이다.

시작 대상: [[colimits-coequalizers-pushouts|쌍대극한·쌍대동등자·밂]]의 (2)의 (ii)에 의해 $(I, \emptyset)$는 빈 범주에서 $\mathscr{A}$로의 하나뿐인 도식의 쌍대극한이고, 앞에서 본 것에 의해 $(F(I), \emptyset)$는 빈 범주에서 $\mathscr{B}$로의 하나뿐인 도식의 쌍대극한이므로, 같은 항목의 (2)의 (ii)에 의해 $F(I)$는 시작 대상이다.

**(5)** [[subcategory|부분범주]]의 (4)에 의해 $I_{\mathscr{S}}(L) = L$이고 $I_{\mathscr{S}}(p_i) = p_i$이므로 $I_{\mathscr{S}}p = p$이다. (i) 정의에 의해 $I_{\mathscr{S}}$는 오른쪽 수반 함자이므로 (2)에서 나온다. (ii) 정의에 의해 $I_{\mathscr{S}}$는 왼쪽 수반 함자이므로 (4)에서 나온다.
:::

## 예시와 반례

:::example[끝 대상을 지키지 않는 포함]
정수의 $\le$를 $P = \{0, 1\}$로 제한한 부분순서 $\le_P$와, 그것을 다시 $Q = \{0\}$으로 제한한 부분순서 $\le_Q$를 둡시다. 포함 $\iota : Q \to P$는 순서를 지키므로 [[examples-of-functors|함자의 예]]의 (6)의 함자 $F_\iota : \mathscr{C}_{\le_Q} \to \mathscr{C}_{\le_P}$가 있습니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (ii)에 의해 $0$은 $\mathscr{C}_{\le_Q}$의 끝 대상이지만 $1 \le 0$이 아니므로 $F_\iota(0) = 0$은 $\mathscr{C}_{\le_P}$의 끝 대상이 아닙니다. 따라서 (3)에 의해 $F_\iota$는 왼쪽 수반 함자를 갖지 않고, [[reflective-subcategory|반사 부분범주]]의 (6)의 (iii)에 의해 $Q$가 정하는 충만 부분범주는 반사 부분범주가 아닙니다. 직접 보아도, $(f, \iota)$가 갈루아 연결이려면 $f(1) \le 0$이 $1 \le 0$과 같아야 하는데 앞의 것은 참이고 뒤의 것은 거짓입니다.
:::

:::counterexample[곱을 지키지 않는 왼쪽 수반 함자]
$K = \{1, 2\}$, $L = \{0\}$이고 $h : K \to L$이 두 원소를 모두 $0$으로 보내는 함수라 합시다. [[galois-connection|갈루아 연결]]의 (7)의 (i)과 (4)에 의해 상을 취하는 함자 $F_{h^{\rightarrow}}$는 역상을 취하는 함자 $F_{h^{\leftarrow}}$의 왼쪽 수반 함자입니다. $\mathscr{I}$가 $\{1, 2\}$ 위의 이산 범주이고 $D$가 대상 $1$, $2$를 $\{1\}$, $\{2\}$로 보내는 $(\mathscr{P}(K), \subseteq)$의 범주로의 도식이면, [[cone-and-limit|도식·뿔·극한]]의 (7)의 (i)에 의해 $D$의 극한은 족 $(\{1\}, \{2\})$의 곱이고, [[products-in-ordered-sets|준순서의 범주에서의 곱과 하한]]의 (2)와 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 하계]]의 (10)의 (ii)에 의해 그 꼭짓점은 하한 $\{1\} \cap \{2\} = \emptyset$뿐입니다. 그런데 $F_{h^{\rightarrow}} \circ D$의 값은 $h(\{1\}) = \{0\}$, $h(\{2\}) = \{0\}$이므로 같은 까닭으로 그 극한의 꼭짓점은 $\{0\} \cap \{0\} = \{0\}$뿐이고, $h(\emptyset) = \emptyset \ne \{0\}$입니다. 따라서 왼쪽 수반 함자 $F_{h^{\rightarrow}}$는 이 극한을 지키지 않습니다. 오른쪽 수반 함자 $F_{h^{\leftarrow}}$는 (2)에 의해 모든 극한을 지키고, 이 경우 그것은 $h^{-1}(Y \cap Y') = h^{-1}(Y) \cap h^{-1}(Y')$라는 것입니다.
:::

## 확인 질문

:::check[반례 '곱을 지키지 않는 왼쪽 수반 함자'에서 h 가 단사이면 F_{h^→} 는 두 부분집합의 곱을 지키는가?]
지킵니다. $X, X' \subseteq K$에 대하여 늘 $h(X \cap X') \subseteq h(X) \cap h(X')$입니다. $h$가 단사이면, $y \in h(X) \cap h(X')$일 때 $y = h(x) = h(x')$인 $x \in X$, $x' \in X'$이 있고 $x = x'$이므로 $y \in h(X \cap X')$입니다. 따라서 $h(X \cap X') = h(X) \cap h(X')$이고, [[products-in-ordered-sets|준순서의 범주에서의 곱과 하한]]의 (3)의 (ii)에 의해 이것이 $h(X)$와 $h(X')$의 곱의 대상입니다.
:::

:::check[(1)에서 𝓘 가 빈 범주이면 Ψ_A 는 무엇인가?]
[[cone-and-limit|도식·뿔·극한]]의 (7)의 (ii)에 의해 $\operatorname{Cn}(F(A), D) = \{\emptyset\}$이고 $\operatorname{Cn}(A, G \circ D) = \{\emptyset\}$이므로, $\Psi_A$는 $\emptyset$을 $\emptyset$으로 보내는 함수입니다. 이때 (2)는 (3), 곧 끝 대상이 끝 대상으로 간다는 것이 됩니다.
:::
