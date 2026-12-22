---
title: 연속함수의 합성과 유도하는 준동형
title_en: Functoriality of Homology for Continuous Maps
aliases: [연속함수에 대한 호몰로지의 함자성, 위상동형사상이 유도하는 동형사상, functoriality of simplicial homology for continuous maps]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N05", "55U10"]
level: undergrad
summary: 연속함수가 호몰로지에 유도하는 준동형은 항등함수를 항등함수로, 합성을 합성으로 옮긴다. 따라서 위상동형사상은 동형사상을 유도하고, 왼쪽 역이 있는 연속함수는 단사인 준동형을 유도한다. 위상동형사상으로 옮긴 함수와 단체 사상이나 세분을 앞뒤에 합성한 함수의 식을 함께 적는다.
requires: [subset, function, function-composition, injective-surjective-bijective, inverse-function, continuous-map, composition-of-continuous-maps, homeomorphism, module, module-homomorphism, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, simplicial-map, simplicial-homology, augmentation-and-reduced-homology, chain-map-and-induced-map, chain-map-of-a-simplicial-map, functoriality-of-simplicial-homology, homology-of-simplex-and-its-boundary, geometric-realization, realization-of-a-simplicial-map, homology-of-a-graph, iterated-barycentric-subdivision, last-vertex-map, subdivision-preserves-homology, simplicial-approximation, composition-of-simplicial-approximations, induced-homomorphism-of-a-continuous-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance, Theorem 4.1.22, 4.1.23, p. 65 (postol.txt:3311–3316); Example 4.1.8, p. 66 (postol.txt:3374–3379); 4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.29 의 4, Theorem 4.1.30, p. 68 (postol.txt:3446–3461); Theorem 4.1.32 뒤 문단, p. 69"
    checked: original
    note: "출처 Theorem 4.1.22 는 항등함수가 항등 준동형을 유도하고 (kh)∗ = k∗h∗ 이며 축약 호몰로지에서도 같다는 것을 증명 없이 적는다. Theorem 4.1.23 은 위상동형사상이 유도하는 준동형이 동형사상이라는 것이고, h 와 h⁻¹ 을 합성해서 얻는다고 적는다. (1), (2), (6)이 앞의 정리, (3)의 (i)이 뒤의 정리이다. 예시 '두 바퀴 도는 함수를 되풀이하기'는 합성의 degree 가 degree 의 곱이라는 Theorem 4.1.29 의 4 를 원에서 쓴 것과 같고, 예시 '삼각형의 실현을 둘레로 밀어 넣기'는 공에서 구면으로의 수축사상이 없다는 Theorem 4.1.30 의 원판의 경우와 같은 내용이다. 확인 질문 '거꾸로 합성한 것'의 답에 나오는 둘레와 한 점은 Example 4.1.8 의 원과 한 점이고, 확인 질문 '두 위상동형사상'의 −1배는 좌표 하나의 부호를 바꾸는 사상의 degree 가 −1 이라는 p. 69 의 문장과 관계있다."
  - ref: ivanov-alexander-sperner
    loc: "6. Homology groups and their topological invariance 절, The topological invariance theorem for homology groups 와 증명, p. 27–28 (ivanov.txt:1205–1279)"
    checked: original
    note: "출처는 위상동형사상 f 와 그 역함수 g 의 단체 근사 φ, ϑ, ψ 를 차례로 잡아, 합성한 단체 사상이 항등함수의 단체 근사라는 것에서 ϑ 가 유도하는 준동형이 단사이고 전사라는 것을 얻는다. 이 항목은 합성의 식 (1)을 먼저 증명하고 (3)을 거기서 얻는다. 뒤의 함수에 맞춰 가운데 복합체를 세분하고 앞의 함수를 그 세분으로 근사하는 순서는 출처와 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것, 단체 사상은 [[simplicial-map|단체 사상]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 동형사상은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다. $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것, $\tilde{H}_p(K; R)$는 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. $H_p(\lambda^{K,N})$은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, $H_p(f_\#)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것, $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, $\ell_K^N$은 [[last-vertex-map|마지막 꼭짓점 사상]]의 것, $\lambda^{K,N}$은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 것이다. 유도하는 준동형 $H_p^{K,L}(\varphi)$와 $\tilde{H}_p^{K,L}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이고, $A$의 [[inverse-function|항등함수]]를 $i_A$로 쓴다. 아래에서 $K$, $L$, $J$는 단체 복합체이고 $p$는 정수이다.

1. (합성) $\varphi : X_K \to X_L$과 $\psi : X_L \to X_J$가 [[continuous-map|연속함수]]이면
   $$
   \begin{aligned}
   &H_p^{K,J}(\psi \circ \varphi) \\
   &\quad = H_p^{L,J}(\psi) \circ H_p^{K,L}(\varphi)
   \end{aligned}
   $$
   이다.
2. (항등함수) $H_p^{K,K}(i_{X_K}) = i_{H_p(K; R)}$이다.
3. (역함수와 한쪽 역)
   - (i) $\theta : X_K \to X_L$이 위상동형사상이면 $H_p^{K,L}(\theta)$는 동형사상이고 그 역함수는 $H_p^{L,K}(\theta^{-1})$이다.
   - (ii) $\varphi : X_K \to X_L$과 $\rho : X_L \to X_K$가 연속이고 $\rho \circ \varphi = i_{X_K}$이면, $H_p^{K,L}(\varphi)$는 단사이고 $H_p^{L,K}(\rho)$는 전사이다.
4. (위상동형사상으로 옮긴 함수) $\theta : X_K \to X_L$이 위상동형사상이고 $\varphi : X_K \to X_K$가 연속이면
   $$
   \begin{aligned}
   &H_p^{L,L}(\theta \circ \varphi \circ \theta^{-1}) \\
   &\quad = H_p^{K,L}(\theta) \circ H_p^{K,K}(\varphi) \\
   &\qquad \circ H_p^{K,L}(\theta)^{-1}
   \end{aligned}
   $$
   이다.
5. (단체 사상과 세분을 합성하기) $\varphi : X_K \to X_L$이 연속이고 $M$, $N$은 $0$ 이상인 정수라 하자.
   - (i) $f : L \to J$가 단체 사상이면 $H_p^{K,J}(X_f \circ \varphi) = H_p(f_\#) \circ H_p^{K,L}(\varphi)$이다.
   - (ii) $f : J \to K$가 단체 사상이면 $H_p^{J,L}(\varphi \circ X_f) = H_p^{K,L}(\varphi) \circ H_p(f_\#)$이다. 특히 $J$가 $K$의 부분 복합체이고 $f$가 포함 함수 $V(J) \to V(K)$일 때 그렇다.
   - (iii) $K' = \operatorname{Sd}^N K$, $L' = \operatorname{Sd}^M L$이면
     $$
     \begin{aligned}
     &H_p^{K',L'}\bigl((\beta_L^M)^{-1} \circ \varphi \circ \beta_K^N\bigr) \\
     &\quad = H_p(\lambda^{L,M}) \circ H_p^{K,L}(\varphi) \\
     &\qquad \circ H_p((\ell_K^N)_\#)
     \end{aligned}
     $$
     이다.
6. (축약 호몰로지) 나오는 복합체가 모두 빈 복합체가 아니면 (1)–(5)는 $H_p$를 $\tilde{H}_p$로 바꾸어도 성립한다. 이때 $H_p(f_\#)$, $H_p(\lambda^{L,M})$, $H_p((\ell_K^N)_\#)$는 축약 호몰로지로 제한한 것으로 바꾼다. (1)과 (3)에서는 $K \ne \emptyset$이면 나머지 복합체도 빈 복합체가 아니다.
:::

:::english
Let $K$, $L$, $J$ be simplicial complexes, $p$ an integer and $R$ a commutative ring with identity. The identity function of $A$ is written $i_A$.

1. (Composition) If $\varphi : X_K \to X_L$ and $\psi : X_L \to X_J$ are continuous, then
   $$
   \begin{aligned}
   &H_p^{K,J}(\psi \circ \varphi) \\
   &\quad = H_p^{L,J}(\psi) \circ H_p^{K,L}(\varphi).
   \end{aligned}
   $$
2. (Identity) $H_p^{K,K}(i_{X_K}) = i_{H_p(K; R)}$.
3. (Inverses and one-sided inverses) (i) If $\theta : X_K \to X_L$ is a homeomorphism, then $H_p^{K,L}(\theta)$ is an isomorphism with inverse $H_p^{L,K}(\theta^{-1})$. (ii) If $\varphi : X_K \to X_L$ and $\rho : X_L \to X_K$ are continuous and $\rho \circ \varphi = i_{X_K}$, then $H_p^{K,L}(\varphi)$ is injective and $H_p^{L,K}(\rho)$ is surjective.
4. (Transport by a homeomorphism) If $\theta : X_K \to X_L$ is a homeomorphism and $\varphi : X_K \to X_K$ is continuous, then
   $$
   \begin{aligned}
   &H_p^{L,L}(\theta \circ \varphi \circ \theta^{-1}) \\
   &\quad = H_p^{K,L}(\theta) \circ H_p^{K,K}(\varphi) \\
   &\qquad \circ H_p^{K,L}(\theta)^{-1}.
   \end{aligned}
   $$
5. (Composing with simplicial maps and subdivisions) Let $\varphi : X_K \to X_L$ be continuous and $M, N \ge 0$ integers. (i) If $f : L \to J$ is a simplicial map, then $H_p^{K,J}(X_f \circ \varphi) = H_p(f_\#) \circ H_p^{K,L}(\varphi)$. (ii) If $f : J \to K$ is a simplicial map, then $H_p^{J,L}(\varphi \circ X_f) = H_p^{K,L}(\varphi) \circ H_p(f_\#)$; in particular this holds when $J$ is a subcomplex of $K$ and $f$ is the inclusion $V(J) \to V(K)$. (iii) If $K' = \operatorname{Sd}^N K$ and $L' = \operatorname{Sd}^M L$, then
   $$
   \begin{aligned}
   &H_p^{K',L'}\bigl((\beta_L^M)^{-1} \circ \varphi \circ \beta_K^N\bigr) \\
   &\quad = H_p(\lambda^{L,M}) \circ H_p^{K,L}(\varphi) \\
   &\qquad \circ H_p((\ell_K^N)_\#).
   \end{aligned}
   $$
6. (Reduced homology) If all complexes that occur are nonempty, then (1)–(5) hold with $H_p$ replaced by $\tilde{H}_p$, where $H_p(f_\#)$, $H_p(\lambda^{L,M})$ and $H_p((\ell_K^N)_\#)$ are replaced by their restrictions to reduced homology. In (1) and (3), if $K \ne \emptyset$ then the other complexes are nonempty as well.
:::

## 직관

호몰로지는 공간의 그림을 가군의 그림으로 옮기는 번역과 같습니다. 화살표를 이어 붙인 다음 번역하든, 번역한 다음 이어 붙이든 결과가 같다는 것이 (1)입니다. 이 성질이 있으면 공간 쪽의 등식이 가군 쪽의 등식이 됩니다.

(3)의 (ii)가 그 쓰임을 보여 줍니다. $\rho \circ \varphi$가 항등함수라는 등식을 번역하면, $H_p^{K,L}(\varphi)$로 보낸 것을 $H_p^{L,K}(\rho)$로 되돌릴 수 있다는 등식이 됩니다. 되돌릴 수 있으려면 $\varphi$가 유도하는 준동형은 아무것도 잃지 않아야 합니다. 가군을 계산해서 그것이 불가능하다는 것을 알면, 그런 연속함수 $\rho$가 없다는 것도 알게 됩니다. 연속함수가 단사라는 것만으로는 유도하는 준동형이 단사이지 않다는 것에 주의하십시오. 아래 반례가 그런 경우입니다.

## 증명

:::idea
(1)은 [[composition-of-simplicial-approximations|단체 근사의 합성]]을 그대로 쓴다. 가운데 복합체를 세분한 횟수 $M$이 들어가지만, $H_p^{K,L}(\varphi)$와 $H_p^{L,J}(\psi)$의 식에 $H_p((\ell_L^M)_\#)$와 그 역이 한 번씩 나와 지워진다. (2) 뒤의 것은 (1)에서 형식적으로 따라 나온다.
:::

:::hint
$g$가 $(\beta_L^M)^{-1} \circ \varphi$의 단체 근사이면 $\ell_L^M \circ g$는 $\varphi$의 단체 근사입니다. 이것으로 $H_p^{K,L}(\varphi)$를 쓰면 무엇이 됩니까?
:::

:::hint
(3)의 (ii)에서는 (1)과 (2)를 등식 $\rho \circ \varphi = i_{X_K}$의 양변에 쓰십시오.
:::

:::proof
**(1)의 증명.** [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)에 의해 $\psi \circ \varphi$는 연속이다. 단체 근사의 합성의 (3)에 의해 $0$ 이상인 정수 $M$, $N$과 다음 두 함수가 있다. $h : V(\operatorname{Sd}^M L) \to V(J)$는 $\psi$의 $M$번 세분한 단체 근사이고, $g : V(\operatorname{Sd}^N K) \to V(\operatorname{Sd}^M L)$은 $(\beta_L^M)^{-1} \circ \varphi$의 $N$번 세분한 단체 근사이다. 같은 항목의 (1)과 (2)에 의해 $h \circ g$는 $\psi \circ \varphi$의, $\ell_L^M \circ g$는 $\varphi$의 $N$번 세분한 단체 근사이다.
$$
\begin{aligned}
A &= H_p((\ell_K^N)_\#), \\
B &= H_p((\ell_L^M)_\#)
\end{aligned}
$$
로 쓰면 이 둘은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 (4)의 (iv)에 의해 동형사상이다. $g$, $h$, $\ell_L^M$은 단체 사상이므로 [[functoriality-of-simplicial-homology|함자성과 동형 불변성]]의 (2)와 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (2)에 의해
$$
\begin{aligned}
H_p^{K,L}(\varphi) &= B \circ H_p(g_\#) \circ A^{-1}, \\
H_p^{L,J}(\psi) &= H_p(h_\#) \circ B^{-1}, \\
H_p^{K,J}(\psi \circ \varphi) &= H_p(h_\#) \circ H_p(g_\#) \\
&\quad \circ A^{-1}
\end{aligned}
$$
이다. 둘째 식에 첫째 식을 합성하면 $B^{-1} \circ B$가 항등함수이므로 셋째 식의 오른쪽이 된다.

**(2)의 증명.** 연속함수가 유도하는 준동형의 (3)의 (ii)이다.

**(3)의 증명.** (ii) (1)과 (2)에 의해
$$
\begin{aligned}
&H_p^{L,K}(\rho) \circ H_p^{K,L}(\varphi) \\
&\quad = H_p^{K,K}(i_{X_K}) = i_{H_p(K; R)}
\end{aligned}
$$
이다. $H_p^{K,L}(\varphi)(x) = H_p^{K,L}(\varphi)(y)$이면 양변에 $H_p^{L,K}(\rho)$를 써서 $x = y$이므로 $H_p^{K,L}(\varphi)$는 단사이다. 모든 $x \in H_p(K; R)$는 $H_p^{K,L}(\varphi)(x)$의 상이므로 $H_p^{L,K}(\rho)$는 전사이다.

(i) $\theta$가 위상동형사상이면 $\theta$와 $\theta^{-1}$은 연속이고 $\theta^{-1} \circ \theta = i_{X_K}$, $\theta \circ \theta^{-1} = i_{X_L}$이다. 두 등식에 (1)과 (2)를 쓰면 $H_p^{L,K}(\theta^{-1}) \circ H_p^{K,L}(\theta)$는 $H_p(K; R)$의, $H_p^{K,L}(\theta) \circ H_p^{L,K}(\theta^{-1})$은 $H_p(L; R)$의 항등함수이다. [[module-homomorphism|가군 준동형과 동형사상]]의 (4)의 (ii)를 쓴다.

**(4)의 증명.** (1)을 두 번 쓰면 왼쪽은 $H_p^{K,L}(\theta) \circ H_p^{K,K}(\varphi) \circ H_p^{L,K}(\theta^{-1})$이고, 마지막 것은 (3)의 (i)에 의해 $H_p^{K,L}(\theta)^{-1}$이다.

**(5)의 증명.** (i), (ii) 단체 사상의 실현은 연속이고([[realization-of-a-simplicial-map|단체 사상의 실현]]의 (3)) 연속함수가 유도하는 준동형의 (3)의 (i)에 의해 $X_f$가 유도하는 준동형은 $H_p(f_\#)$이다. (1)을 쓴다. 부분 복합체의 포함 함수가 단체 사상이라는 것은 [[simplicial-map|단체 사상]]의 (6)의 (i)이다. (iii) 연속함수가 유도하는 준동형의 (4)에 의해 $\beta_K^N : X_{K'} \to X_K$가 유도하는 준동형은 $H_p((\ell_K^N)_\#)$, $(\beta_L^M)^{-1} : X_L \to X_{L'}$이 유도하는 준동형은 $H_p(\lambda^{L,M})$이다. (1)을 두 번 쓴다.

**(6)의 증명.** $K \ne \emptyset$이면 연속함수가 유도하는 준동형의 (6)의 (ii)에 의해 $\varphi : X_K \to X_L$에서 $L \ne \emptyset$이고, 같은 까닭으로 $J \ne \emptyset$이다. $\tilde{H}_p^{K,L}(\varphi)$는 $H_p^{K,L}(\varphi)$를 $\tilde{H}_p(K; R)$로 제한한 것이므로 (1), (2), (4), (5)의 등식을 $\tilde{H}_p$의 원소에서 읽으면 축약 호몰로지의 등식이 된다. (5)의 $H_p(f_\#)$, $H_p(\lambda^{L,M})$, $H_p((\ell_K^N)_\#)$는 모두 연속함수가 유도하는 준동형과 같으므로 마찬가지로 제한된다. (3)의 증명은 (1)과 (2)만 썼으므로 그대로 된다.
:::

## 예시와 반례

:::example[두 바퀴 도는 함수를 되풀이하기]
[[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (3)의 (iii)으로 계산할 수 있는, 삼각형의 둘레 $P$를 두 바퀴 도는 함수 $\varphi : X_P \to X_P$는 $H_1(P; R)$에 $2$배를 유도합니다(그 항목의 첫 예시). (1)에 의해 $\varphi \circ \varphi$는 $4$배를, $\varphi$를 $m$번 합성한 함수는 $2^m$배를 유도합니다. 합성한 함수의 단체 근사를 따로 찾을 필요가 없습니다. $R = \mathbb{Z}$이면 $m \ge 1$에서 $2^m$배는 전사가 아니므로, (3)의 (i)에 의해 이 함수들은 위상동형사상이 아닙니다.
:::

:::example[삼각형의 실현을 둘레로 밀어 넣기]
$P$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]], $T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 합시다. 두 복합체는 꼭짓점이 같으므로 $X_P$는 $X_T$의 부분집합이고, 포함 함수 $j : X_P \to X_T$는 단체 사상의 실현입니다. $P$의 모든 점을 그대로 두는 연속함수 $\rho : X_T \to X_P$가 있다면 $\rho \circ j$는 $X_P$의 항등함수입니다. 그러면 (3)의 (ii)에 의해 $H_1^{P,T}(j) : H_1(P; \mathbb{Z}) \to H_1(T; \mathbb{Z})$가 단사여야 합니다. 그러나 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에 의해 $H_1(P; \mathbb{Z}) \cong \mathbb{Z}$이고, 그 항목의 (4)에 의해 $T$는 비순환이어서 $H_1(T; \mathbb{Z})$는 영가군입니다. 그러므로 그런 $\rho$는 없습니다.
:::

:::counterexample[단사인 연속함수와 전사인 연속함수]
위의 예의 $j$는 단사이지만 $H_1^{P,T}(j)$는 단사가 아닙니다. $H_1(T; \mathbb{Z})$가 영가군이기 때문입니다.

전사도 옮겨지지 않습니다. $E$를 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$이 생성하는 단체 복합체라 하고, $f(0) = f(3) = 0$, $f(1) = 1$, $f(2) = 2$로 두면 $f$는 $E$에서 $P$로의 단체 사상입니다. $E$의 세 변은 $P$의 세 변으로 가므로 $X_f$는 전사입니다. $E$는 나무의 복합체이므로 [[homology-of-a-graph|그래프의 호몰로지]]의 (5)에 의해 $H_1(E; \mathbb{Z})$는 영가군이고, $H_1^{E,P}(X_f)$는 영 준동형입니다. $H_1(P; \mathbb{Z})$는 영가군이 아니므로 이것은 전사가 아닙니다. (3)의 (ii)가 요구하는 것은 단사나 전사가 아니라, 합성이 항등함수가 되는 연속함수입니다.
:::

## 확인 질문

:::check[거꾸로 합성한 것]
$\varphi : X_K \to X_L$과 $\rho : X_L \to X_K$가 연속이고 $\rho \circ \varphi = i_{X_K}$라 합시다. $H_p(L; R)$가 영가군이면 $H_p(K; R)$는 어떻습니까? $H_p(K; R)$가 영가군이면 $H_p(L; R)$는 어떻습니까?

---

$H_p(L; R)$가 영가군이면 $H_p^{K,L}(\varphi)$가 영가군으로 가는 단사이므로 $H_p(K; R)$도 영가군입니다. 거꾸로는 말할 수 없습니다. $K$가 점 복합체 $\{\{0\}\}$이고 $L$이 삼각형의 둘레이면, $K$의 점을 꼭짓점 $0$의 점으로 보내는 함수와 모든 점을 한 점으로 보내는 함수가 조건을 만족합니다. $H_1(K; \mathbb{Z})$는 영가군이지만 $H_1(L; \mathbb{Z})$는 아닙니다.
:::

:::check[두 위상동형사상]
$\theta, \theta' : X_K \to X_L$이 둘 다 위상동형사상이면 $H_p^{K,L}(\theta) = H_p^{K,L}(\theta')$입니까?

---

아닙니다. $K = L$을 삼각형의 둘레 $P$라 하고, $\theta$를 항등함수, $\theta'$을 꼭짓점 $1$과 $2$를 바꾸는 단체 사상 $f$의 실현이라 합시다. $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$에서 $(f_\#)_1(z) = e_{\{0,2\}} - e_{\{0,1\}} - e_{\{1,2\}} = -z$이므로, $\theta'$이 $H_1(P; \mathbb{Z})$에 유도하는 준동형은 $-1$배입니다. 둘 다 동형사상이지만 서로 다릅니다. $H_p(K; R)$와 $H_p(L; R)$가 동형이라는 것은 위상동형사상 하나만 있으면 되지만, 어떤 동형사상인지는 위상동형사상에 따라 달라집니다.
:::
