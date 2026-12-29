---
title: 근마다 있는 sl₂-삼중
title_en: The sl₂-Triple of a Root
aliases: [sl2-삼중, 근의 sl2-삼중, 근 h_α, 근의 정수성, sl2-triple, coroot element h_alpha, integrality of roots]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20", "17B10"]
level: undergrad
summary: 복소 반단순 리 대수의 근 α 마다 α(h_α) = 2 인 원소 h_α 가 정해지고, 근 공간의 원소 e_α 와 f_α 를 골라 sl₂(ℂ)와 동형인 부분 리 대수를 얻는다. sl₂의 표현론에서 ad(h_α)의 고윳값이 모두 정수라는 것이 나온다.
requires: [dimension-over-a-field, span-and-independence-over-a-field, eigenvalue-over-a-field, complex-field, well-ordering-principle, dual-space, lie-algebra, solvable-lie-algebra, lie-theorem, ideals-and-centralizers-in-a-lie-algebra, common-kernel-of-nilpotent-maps, direct-sum-of-lie-algebras, representation-of-a-lie-algebra, sl2-weight-vectors, irreducible-representations-of-sl2, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, commuting-diagonalizable-maps-over-c, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, toral-subalgebra, root-space-decomposition]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Lemma 19.16 과 그 증명, 그 뒤의 문장, p.97, Theorem 19.19 의 (i), (ii)와 그 증명, p.98"
    checked: original
    note: "Lemma 19.16 의 (i), (ii)가 (1), (3)이고 그 뒤의 문장이 (4)이다. (1)의 증명은 출처와 같이 리의 정리를 쓴다. Theorem 19.19 의 (i)의 뒷부분이 (2)의 (iv), (ii)가 (5)이다. 출처는 sl₂ 의 표현론에서 나온다고 한 줄로 적고, 이 항목은 고유벡터에 e_α 를 되풀이해 올려 근거를 채운다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.2 Lie algebras of Cartan–Killing type, Lemma 2.2.6 과 그 증명, p.55, Example 2.2.12, p.58–59, Remark 2.2.14, p.59, Remark 2.2.16, p.61"
    checked: original
    note: "Lemma 2.2.6 은 [g_α, g_{−α}] 의 원소 h 에서 α(h) = 0 이면 ad(h) = 0 이라는 것이고 (1)에 해당한다. sl₂-삼중(sl_2-triple)이라는 이름은 Remark 2.2.14 의 것이다. 출처는 카르탕–킬링 유형이라는 공리를 두고 단순근에 대해서만 말하고, 이 항목은 반단순 리 대수의 모든 근에 대해 말한다. Example 2.2.12 는 대각합이 0인 n차 행렬에서 이웃한 첨자의 e_i, f_i, h_i 를 적으며, n = 3 인 경우가 이 항목의 첫 예와 겹친다. 이 항목은 이웃하지 않은 첨자 1, 3 의 근을 계산한다. Remark 2.2.14 는 e_i 가 0 이 아닌 스칼라배를 빼고 정해지고 e_i 를 고르면 f_i 가 정해진다고 적으며, 예 '삼중은 하나로 정해지지 않는다' 와 같은 내용이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 1. Preliminaries, p.102–103; 2. Weights and Roots, Proposition 6.5, p.104; 7. Complex Semisimple Lie Algebras, Theorem 6.32, p.117"
    checked: original
    note: "Theorem 6.32 는 단순근마다 sl(2; C) 와 동형인 부분대수가 있다는 것이고 증명 없이 적혀 있다. 6장 1절은 sl(3; C) 의 기저를 적고 [X_3, Y_3] = H_1 + H_2 를 계산하며, 이것은 예 '$\\mathfrak{sl}_3(\\mathbb{C})$의 세 벌' 의 근 ε_1 − ε_3 의 계산과 같다. Proposition 6.5 는 sl(3; C) 의 표현에서 H_1, H_2 의 고윳값이 정수라는 것이고, 딸림표현에 쓰면 (5)의 한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. 근의 집합 $\Phi$, $L_\lambda$, $t_\lambda \in \mathfrak{t}$, $\mathfrak{t}^\vee$ 위의 형식 $(\lambda, \mu)$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 것이다. $\mathfrak{sl}_2(\mathbb{C})$의 기저 $H$, $X$, $Y$와 표현은 [[representation-of-a-lie-algebra|리 대수의 표현]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다. $\alpha \in \Phi$라 하자. 다음이 성립한다.

1. ($h_\alpha$의 정의) $(\alpha, \alpha) \ne 0$이다. 그래서
   $$
   h_\alpha = \frac{2}{(\alpha, \alpha)}\, t_\alpha \in \mathfrak{t}
   $$
   로 정한다.
2. ($h_\alpha$의 성질)
   - (i) $\alpha(h_\alpha) = 2$이고, 모든 $\lambda \in \mathfrak{t}^\vee$에서
     $$
     \lambda(h_\alpha) = \frac{2(\lambda, \alpha)}{(\alpha, \alpha)}
     $$
     이다.
   - (ii) $h_{-\alpha} = -h_\alpha$이다.
   - (iii) $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(h_\alpha)$이고, $h_\alpha$는 이 부분공간의 원소 가운데 $\alpha$의 값이 $2$인 하나뿐인 원소이다.
   - (iv) $\mathfrak{t}$의 모든 원소는 $\beta \in \Phi$인 $h_\beta$들의 일차결합이다.
3. ($\mathfrak{sl}_2$-삼중) $e_\alpha \in L_\alpha$, $e_\alpha \ne 0_L$이면 $[e_\alpha, f_\alpha] = h_\alpha$인 $f_\alpha \in L_{-\alpha}$가 있다. 이때
   $$
   \begin{aligned}
   [h_\alpha, e_\alpha] &= 2e_\alpha, \\
   [h_\alpha, f_\alpha] &= -2f_\alpha, \\
   [e_\alpha, f_\alpha] &= h_\alpha
   \end{aligned}
   $$
   이다. $e_\alpha \in L_\alpha$, $f_\alpha \in L_{-\alpha}$이고 $[e_\alpha, f_\alpha] = h_\alpha$인 열 $e_\alpha, h_\alpha, f_\alpha$를 근 $\alpha$의 **$\mathfrak{sl}_2$-삼중**($\mathfrak{sl}_2$-triple)이라 한다. $e_\alpha, h_\alpha, f_\alpha$가 $\alpha$의 $\mathfrak{sl}_2$-삼중이면 $f_\alpha, -h_\alpha, e_\alpha$는 $-\alpha$의 $\mathfrak{sl}_2$-삼중이다.
4. ($\mathfrak{sl}_2(\mathbb{C})$의 상) $e_\alpha, h_\alpha, f_\alpha$가 $\alpha$의 $\mathfrak{sl}_2$-삼중이면
   $$
   \begin{aligned}
   &\psi(H) = h_\alpha, \quad \psi(X) = e_\alpha, \\
   &\psi(Y) = f_\alpha
   \end{aligned}
   $$
   인 리 대수 준동형 $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$이 정확히 하나 있고, $\psi$는 단사이다. 따라서 $\operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 $L$의 부분 리 대수이고, $\operatorname{ad} \circ \psi$는 $\mathfrak{sl}_2(\mathbb{C})$의 $L$ 위의 표현이다.
5. (정수성) $\operatorname{ad}(h_\alpha)$의 고윳값은 모두 정수이다. 특히 모든 $\beta \in \Phi$에서 $\beta(h_\alpha)$는 정수이다.
6. (동형사상) $\varphi : L \to L'$이 리 대수의 동형사상이고 $\alpha'$이 반단순 리 대수의 근 공간 분해의 (7)의 것이면 $\varphi(h_\alpha) = h_{\alpha'}$이고, $\varphi(e_\alpha), h_{\alpha'}, \varphi(f_\alpha)$는 $\alpha'$의 $\mathfrak{sl}_2$-삼중이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and let $\mathfrak{t}$ be a maximal toral subalgebra of $L$. Let $\Phi$, $L_\lambda$, $t_\lambda \in \mathfrak{t}$ and the form $(\lambda, \mu)$ on $\mathfrak{t}^\vee$ be those of the root space decomposition of $L$, and let $H$, $X$, $Y$ be the basis of $\mathfrak{sl}_2(\mathbb{C})$. Integers and real numbers written where a complex number is expected are read by the convention for the complex field. Let $\alpha \in \Phi$. The following hold.

1. (Definition of $h_\alpha$) $(\alpha, \alpha) \ne 0$. We therefore put
   $$
   h_\alpha = \frac{2}{(\alpha, \alpha)}\, t_\alpha \in \mathfrak{t}.
   $$
2. (Properties of $h_\alpha$)
   - (i) $\alpha(h_\alpha) = 2$, and for all $\lambda \in \mathfrak{t}^\vee$,
     $$
     \lambda(h_\alpha) = \frac{2(\lambda, \alpha)}{(\alpha, \alpha)}.
     $$
   - (ii) $h_{-\alpha} = -h_\alpha$.
   - (iii) $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(h_\alpha)$, and $h_\alpha$ is the only element of this subspace at which $\alpha$ takes the value $2$.
   - (iv) Every element of $\mathfrak{t}$ is a linear combination of the $h_\beta$ with $\beta \in \Phi$.
3. ($\mathfrak{sl}_2$-triples) If $e_\alpha \in L_\alpha$ and $e_\alpha \ne 0_L$, then there is $f_\alpha \in L_{-\alpha}$ with $[e_\alpha, f_\alpha] = h_\alpha$. In that case
   $$
   \begin{aligned}
   [h_\alpha, e_\alpha] &= 2e_\alpha, \\
   [h_\alpha, f_\alpha] &= -2f_\alpha, \\
   [e_\alpha, f_\alpha] &= h_\alpha.
   \end{aligned}
   $$
   A sequence $e_\alpha, h_\alpha, f_\alpha$ with $e_\alpha \in L_\alpha$, $f_\alpha \in L_{-\alpha}$ and $[e_\alpha, f_\alpha] = h_\alpha$ is called an **$\mathfrak{sl}_2$-triple** of the root $\alpha$. If $e_\alpha, h_\alpha, f_\alpha$ is an $\mathfrak{sl}_2$-triple of $\alpha$, then $f_\alpha, -h_\alpha, e_\alpha$ is an $\mathfrak{sl}_2$-triple of $-\alpha$.
4. (The image of $\mathfrak{sl}_2(\mathbb{C})$) If $e_\alpha, h_\alpha, f_\alpha$ is an $\mathfrak{sl}_2$-triple of $\alpha$, then there is exactly one homomorphism of Lie algebras $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$ with
   $$
   \begin{aligned}
   &\psi(H) = h_\alpha, \quad \psi(X) = e_\alpha, \\
   &\psi(Y) = f_\alpha,
   \end{aligned}
   $$
   and $\psi$ is injective. Hence $\operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$ is a Lie subalgebra of $L$ isomorphic to $\mathfrak{sl}_2(\mathbb{C})$, and $\operatorname{ad} \circ \psi$ is a representation of $\mathfrak{sl}_2(\mathbb{C})$ on $L$.
5. (Integrality) All eigenvalues of $\operatorname{ad}(h_\alpha)$ are integers. In particular $\beta(h_\alpha)$ is an integer for every $\beta \in \Phi$.
6. (Isomorphisms) If $\varphi : L \to L'$ is an isomorphism of Lie algebras and $\alpha'$ is as in part (7) of the root space decomposition, then $\varphi(h_\alpha) = h_{\alpha'}$, and $\varphi(e_\alpha), h_{\alpha'}, \varphi(f_\alpha)$ is an $\mathfrak{sl}_2$-triple of $\alpha'$.
:::

## 직관

큰 반단순 리 대수를 이해하는 비결은 그 속에 $\mathfrak{sl}_2(\mathbb{C})$가 여러 벌 들어 있다는 것입니다. 근 $\alpha$와 $-\alpha$의 쌍마다 찾을 수 있습니다. $L_\alpha$에서 $e_\alpha$를, 반대쪽 $L_{-\alpha}$에서 $f_\alpha$를 고르고 괄호를 취하면 $\mathfrak{t}$의 원소가 나옵니다. 길이를 알맞게 맞추면 이 셋이 $X$, $Y$, $H$와 똑같은 규칙으로 움직입니다.

길이를 맞출 수 있으려면 $\alpha(t_\alpha) = (\alpha, \alpha)$가 $0$이 아니어야 합니다. 복소수 위의 형식이라 $0$이 아닌 벡터도 자기 자신과 직교할 수 있으므로, 이것은 거저 얻는 말이 아닙니다. 만약 $0$이라면 $e$, $f$, $t_\alpha$ 셋은 가해 리 대수를 이루고, 리의 정리에 의해 $t_\alpha$는 멱영으로 작용합니다. 그런데 $\mathfrak{t}$의 원소는 대각화 가능하게 작용하므로 모순입니다.

한 벌이 자리를 잡으면 $L$ 전체가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이 됩니다. 이미 아는 표현론을 $L$에 그대로 쓸 수 있습니다. 그 첫 열매가 정수성입니다. $\mathfrak{t}$의 범함수 $\beta$는 복소수 값을 가지지만, $h_\alpha$라는 자리에서 읽으면 언제나 정수입니다. 연속으로 변할 수 있을 것 같던 값들이 격자 위에 놓이고, 여기서부터 분류가 가능해집니다.

## 증명

:::idea
(1)은 $(\alpha, \alpha) = 0$이라 하고 $x$, $y$, $t_\alpha$가 생성하는 가해 부분 리 대수에 리의 정리를 써서 모순을 얻는다. (5)는 $\operatorname{ad}(h_\alpha)$의 고유벡터를 $\operatorname{ad}(e_\alpha)$로 더 올라갈 수 없을 때까지 올리고, 그 꼭대기에서 고윳값이 $0$ 이상인 정수임을 쓴다.
:::

:::hint
$(\alpha, \alpha) = 0$이면 $[t_\alpha, x] = \alpha(t_\alpha)x = 0_L$이다. $\operatorname{Kil}_L(x, y) = 1$이 되게 고르면 $[x, y] = t_\alpha$이다.
:::

:::hint
$\operatorname{ad}(e_\alpha)$를 한 번 쓸 때마다 $\operatorname{ad}(h_\alpha)$의 고윳값은 $2$만큼 커진다. 고윳값은 유한 개이다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]]의 (n)이다.

**1의 증명.** 분해의 (3)의 (ii)에 의해 $\operatorname{Kil}_L(x, y) \ne 0$인 $x \in L_\alpha$, $y \in L_{-\alpha}$가 있다. $y$를 스칼라배하여 $\operatorname{Kil}_L(x, y) = 1$이라 하자. 분해의 (6)에 의해 $[x, y] = t_\alpha$이다. $(\alpha, \alpha) = 0$이라 하자. $\alpha(t_\alpha) = (\alpha, \alpha) = 0$이므로
$$
\begin{aligned}
[t_\alpha, x] &= \alpha(t_\alpha)x = 0_L, \\
[t_\alpha, y] &= -\alpha(t_\alpha)y = 0_L
\end{aligned}
$$
이다. 따라서 $S = \operatorname{span}_{\mathbb{C}}(x, y, t_\alpha)$는 $L$의 부분 리 대수이고(리 대수의 (5)의 (iii)), $[S, S] = \operatorname{span}_{\mathbb{C}}(t_\alpha)$는 가환이므로 $S$는 [[solvable-lie-algebra|가해]]이다(가해 리 대수의 (2)와 (4)의 (ii)). $\operatorname{ad}$를 $S$로 제한한 것은 $S$의 $L$ 위의 표현이고 $t_\alpha \in [S, S]$이므로, [[lie-theorem|리의 정리]]의 (4)에 의해 $\operatorname{ad}(t_\alpha)$는 멱영사상이다. $t_\alpha \in \mathfrak{t}$는 ad-대각화 가능이기도 하므로 $t_\alpha = 0_L$이다([[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]의 (4)의 (ii)). 그러나 $\alpha \ne 0$이므로 $t_\alpha \ne 0_L$이고(분해의 (5)), 이것은 모순이다.

**2의 증명.** (i) $\lambda(t_\alpha) = (\lambda, \alpha)$이므로(분해의 (5)) 식이 나오고, $\lambda = \alpha$로 두면 $\alpha(h_\alpha) = 2$이다. (ii) $t_{-\alpha} = -t_\alpha$이고 $(-\alpha, -\alpha) = (\alpha, \alpha)$이다. (iii) 분해의 (6)에 의해 $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(t_\alpha) = \operatorname{span}_{\mathbb{C}}(h_\alpha)$이다. $\alpha(ch_\alpha) = 2c$이므로 값이 $2$인 것은 $c = 1$일 때뿐이다. (iv) $h_\beta$는 $t_\beta$의 $0$이 아닌 스칼라배이므로 분해의 (5)의 마지막 문장에서 나온다.

**3의 증명.** 분해의 (3)의 (ii)에 의해 $\operatorname{Kil}_L(e_\alpha, y) \ne 0$인 $y \in L_{-\alpha}$가 있다. $y$를 스칼라배하여 $\operatorname{Kil}_L(e_\alpha, f_\alpha) = 2/(\alpha, \alpha)$인 $f_\alpha \in L_{-\alpha}$를 얻는다. 분해의 (6)에 의해 $[e_\alpha, f_\alpha] = \operatorname{Kil}_L(e_\alpha, f_\alpha)\, t_\alpha = h_\alpha$이다. $e_\alpha \in L_\alpha$이고 $\alpha(h_\alpha) = 2$이므로 $[h_\alpha, e_\alpha] = 2e_\alpha$이고, $f_\alpha \in L_{-\alpha}$이므로 $[h_\alpha, f_\alpha] = -2f_\alpha$이다. 마지막 문장은 $[f_\alpha, e_\alpha] = -h_\alpha = h_{-\alpha}$에서 나온다.

**4의 증명.** $H$, $X$, $Y$는 기저이므로 $\psi$의 조건을 만족하는 선형사상은 정확히 하나 있다. (3)의 세 등식과 $[H, X] = 2X$, $[H, Y] = -2Y$, $[X, Y] = H$를 견주면 $\psi$는 기저의 두 원소의 괄호를 보존하므로 리 대수 준동형이다(리 대수의 (7)의 (iii)). $h_\alpha \ne 0_L$이므로 $e_\alpha$와 $f_\alpha$도 $0_L$이 아니다. $h_\alpha \in L_0$, $e_\alpha \in L_\alpha$, $f_\alpha \in L_{-\alpha}$이고 $0$, $\alpha$, $-\alpha$는 서로 다르므로, 분해의 (1)에 의해 이 셋은 일차독립이다. 따라서 $\psi$는 단사이다. $\operatorname{ad} \circ \psi$가 표현이라는 것은 리 대수의 표현의 (2)의 (iii)과 (iv)이다.

**5의 증명.** $c$가 $\operatorname{ad}(h_\alpha)$의 고윳값이고 $v \ne 0_L$, $[h_\alpha, v] = cv$라 하자. (3)에 의해 $\alpha$의 $\mathfrak{sl}_2$-삼중 $e_\alpha, h_\alpha, f_\alpha$를 하나 잡고, (4)의 표현 $\operatorname{ad} \circ \psi$에 표현론을 쓴다. $v_0 = v$, $v_{k+1} = [e_\alpha, v_k]$로 두면 [[sl2-weight-vectors|sl₂(ℂ)의 표현과 H의 고유벡터]]의 (1)에 의해 모든 정수 $k \ge 0$에서 $[h_\alpha, v_k] = (c + 2k)v_k$이다. 모든 $v_k$가 $0_L$이 아니라면 서로 다른 복소수 $c + 2k$가 모두 $\operatorname{ad}(h_\alpha)$의 고윳값인데, $\operatorname{ad}(h_\alpha)$는 대각화 가능이므로 고윳값이 유한 개이다([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (1)). 따라서 $v_{k+1} = 0_L$인 $k \ge 0$이 있고, 그 가운데 가장 작은 것을 $k$라 하면([[well-ordering-principle|자연수의 정렬 원리]]) $v_k \ne 0_L$이다. $w = v_k$는 $[h_\alpha, w] = (c + 2k)w$이고 $[e_\alpha, w] = 0_L$이므로, [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (4)에 의해 $c + 2k$는 $0$ 이상인 정수이다. 따라서 $c$는 정수이다. $\beta \in \Phi$이면 $L_\beta \ne \{0_L\}$이므로 $\beta(h_\alpha)$는 $\operatorname{ad}(h_\alpha)$의 고윳값이다.

**6의 증명.** 분해의 (7)에 의해 $\varphi(t_\alpha) = t_{\alpha'}$이고 $(\alpha', \alpha') = (\alpha, \alpha)$이므로 $\varphi(h_\alpha) = h_{\alpha'}$이다. $\varphi(e_\alpha) \in L'_{\alpha'}$, $\varphi(f_\alpha) \in L'_{-\alpha'}$이고 $[\varphi(e_\alpha), \varphi(f_\alpha)] = \varphi(h_\alpha) = h_{\alpha'}$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_3(\mathbb{C})$의 세 벌]
$\mathfrak{t}$가 $\mathfrak{sl}_3(\mathbb{C})$의 대각행렬 전체이고 $\varepsilon_i(\operatorname{diag}(h_1, h_2, h_3)) = h_i$라 합시다. $\alpha = \varepsilon_1 - \varepsilon_3$이면 $t_\alpha = \tfrac{1}{6}\operatorname{diag}(1, 0, -1)$이고 $(\alpha, \alpha) = \tfrac{1}{3}$이므로 $h_\alpha = \operatorname{diag}(1, 0, -1)$입니다. $e_\alpha = E_{1,3}$, $f_\alpha = E_{3,1}$로 고르면 $[E_{1,3}, E_{3,1}] = E_{1,1} - E_{3,3} = h_\alpha$입니다. $1$행과 $3$행, $1$열과 $3$열만 쓰는 행렬이 이루는 $\mathfrak{sl}_2(\mathbb{C})$입니다. 나머지 두 벌은 첨자 $1, 2$와 첨자 $2, 3$으로 얻습니다.

$\operatorname{ad}(h_\alpha)$의 고윳값은 $\mathfrak{t}$에서 $0$, $E_{1,3}$과 $E_{3,1}$에서 $2$와 $-2$, $E_{1,2}$와 $E_{2,3}$에서 $1$, $E_{2,1}$과 $E_{3,2}$에서 $-1$입니다. 모두 정수입니다.
:::

:::example[삼중은 하나로 정해지지 않는다]
$c \ne 0$이 복소수이면 $ce_\alpha, h_\alpha, c^{-1}f_\alpha$도 $\alpha$의 $\mathfrak{sl}_2$-삼중입니다. $\mathfrak{sl}_2(\mathbb{C})$에서 $2X, H, \tfrac{1}{2}Y$가 그렇습니다. 가운데 원소 $h_\alpha$는 (1)의 식으로 정해지므로 바뀌지 않습니다.
:::

:::counterexample[$t_\alpha$에서 읽은 값은 정수가 아니다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $t_\alpha = \tfrac{1}{4}H$이므로 $\alpha(t_\alpha) = \tfrac{1}{2}$입니다. (5)의 정수성은 $\mathfrak{t}$의 아무 원소가 아니라 $h_\alpha$에서 읽은 값에 관한 말입니다.
:::

:::counterexample[$\mathfrak{t}$ 안의 $0$이 아닌 원소가 자기 자신과 직교하는 경우]
$L$이 $\mathfrak{sl}_2(\mathbb{C})$ 두 개의 [[direct-sum-of-lie-algebras|직합]]이고 $\mathfrak{t} = \{(aH, bH) : a, b \in \mathbb{C}\}$라 합시다. $h = (H, iH)$이면 $\operatorname{Kil}_L(h, h) = 8 + 8i^2 = 0$입니다. $h \ne 0$인데 그렇습니다. 범함수로 옮기면 $(\lambda, \lambda) = 0$이고 $\lambda \ne 0$인 $\lambda \in \mathfrak{t}^\vee$가 있습니다. (1)은 근에 대해서만 이런 일이 없다고 말합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\alpha \in \Phi$라는 것은 어디에 쓰였는가?]
두 곳입니다. $L_\alpha$와 $L_{-\alpha}$에서 $\operatorname{Kil}_L(x, y) = 1$인 $x$, $y$를 고르는 데와, $\alpha \ne 0$에서 $t_\alpha \ne 0_L$을 얻는 데 쓰였습니다. 근이 아닌 $\lambda \ne 0$에서는 $L_\lambda = \{0_L\}$이라 앞의 것이 되지 않습니다.
:::

:::check[$\beta(h_\alpha) = 0$이면 $\alpha(h_\beta)$는 얼마인가?]
$0$입니다. (2)의 (i)에 의해 $\beta(h_\alpha) = 0$은 $(\beta, \alpha) = 0$과 같고, 형식이 대칭이므로 $(\alpha, \beta) = 0$이며 $\alpha(h_\beta) = 0$입니다. $0$이 아닌 값이면 $\beta(h_\alpha)$와 $\alpha(h_\beta)$가 다를 수 있습니다.
:::
