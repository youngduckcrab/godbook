---
title: 극대 단체 하나를 더할 때의 호몰로지
title_en: Homology After Attaching a Maximal Simplex
aliases: [극대 단체 하나를 빼기, 극대 단체 붙이기, 단체 하나를 붙일 때, attaching a maximal simplex, removing a maximal simplex, attaching a top simplex]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 극대 단체 t 를 뺀 K − {t} 는 부분 복합체이고, t 의 차원을 n 이라 할 때 차원 n − 1, n 이 아닌 호몰로지는 바뀌지 않는다. t 의 경계 b 는 K − {t} 의 순환이며, H_{n−1}(K) 는 H_{n−1}(K − {t}) 를 b 의 류가 생성한 부분가군으로 나눈 몫과 동형이다. H_n(K) 에서는 t 에서의 값을 읽는 준동형의 상이 b 의 류의 소멸 아이디얼이고 핵이 포함이 주는 준동형의 상이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, subset-of-finite-set, well-ordering-principle, even-and-odd, module, module-homomorphism, submodule, generated-submodule, cyclic-module-and-annihilator, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, free-module-on-a-finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, augmentation-and-reduced-homology, cone-is-acyclic, homology-of-simplex-and-its-boundary, elementary-collapse, ring-examples, integers-modulo-n, finite-integral-domain-is-a-field]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.2.1 소절, Theorem 4.2.1, p.70"
    checked: original
    note: "출처의 Theorem 4.2.1 은 복합체 K 와 부분 복합체 K0 의 쌍에 대한 호몰로지 긴 완전열 … → H_p(K0) → H_p(K) → H_p(K, K0) → H_{p−1}(K0) → … 를 진술하고, 증명은 뒤의 zig-zag 보조정리에 맡긴다. 이 항목의 (2)–(4)는 K0 = K − {t} 인 경우에 해당하지만, 이 항목은 상대 호몰로지와 완전열을 쓰지 않고 사슬로 직접 증명한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.11 뒤 문단과 Thm 4.2.1 을 원문으로, 자유로운 단체의 극대성 논법과 반례 제목을 확인"
---

:::statement
단체 복합체, $K^{(p)}$, 극대 단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, $Rx$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 소멸 아이디얼 $\operatorname{Ann}_R(x)$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. $e_x$와 영으로 넓히기 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$, $\partial^K_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 포함이 주는 준동형 $J^{L,K}_p$는 [[elementary-collapse|기본 붕괴와 호몰로지]]의 것이다.

$K$가 단체 복합체이고 $n \ge 1$인 정수 $n$에 대하여 $t \in K^{(n)}$이 $K$의 극대 단체라 하자. $K' = K - \{t\}$로 두고, 정수 $p$마다 $j_p = j_{K'^{(p)}, K^{(p)}}$, $J_p = J^{K',K}_p$, $B'_p = B_p(K'; R)$로 쓴다.

다음이 성립한다.

1. (부분 복합체와 사슬)
   - (i) $K'$은 $K$의 부분 복합체이고 빈 복합체가 아니다. $K'^{(n)} = K^{(n)} - \{t\}$이고, $p \ne n$이면 $K'^{(p)} = K^{(p)}$이며 $j_p$는 항등함수이다. 특히 $C_{n-1}(K'; R) = C_{n-1}(K; R)$이다.
   - (ii) $b = \partial^K_n(e_t)$로 두면 $b \in Z_{n-1}(K'; R)$이다.
   - (iii) 모든 $c \in C_n(K; R)$에 대하여 $c - c(t)e_t = j_n(c')$인 $c' \in C_n(K'; R)$가 정확히 하나 있고, $\partial^K_n(c) = \partial^{K'}_n(c') + c(t)\,b$이다.
   - (iv) 모든 $d \in C_{n+1}(K; R)$에서 $\partial^K_{n+1}(d)(t) = 0$이다.
2. (다른 차원) $p \notin \{n - 1, n\}$이면 $Z_p(K'; R) = Z_p(K; R)$, $B'_p = B_p(K; R)$, $H_p(K'; R) = H_p(K; R)$이고 $J_p$는 항등함수이다. 특히 $J_p$는 동형사상이다.
3. (차원 $n - 1$) $Z_{n-1}(K'; R) = Z_{n-1}(K; R)$이고 $B_{n-1}(K; R) = B'_{n-1} + Rb$이다. $J_{n-1}$은 전사이고
   $$
   \operatorname{Ker} J_{n-1} = R\bigl(b + B'_{n-1}\bigr)
   $$
   이다. 따라서 $H_{n-1}(K; R) \cong H_{n-1}(K'; R)/R\bigl(b + B'_{n-1}\bigr)$이다.
4. (차원 $n$) $A = \operatorname{Ann}_R\bigl(b + B'_{n-1}\bigr)$로 두자. 곧 $A$는 $ab \in B'_{n-1}$인 $a \in R$ 전체이다.
   - (i) $J_n$은 단사이다.
   - (ii) 모든 $c \in Z_n(K; R)$에서 $\Theta_t(c + B_n(K; R)) = c(t)$인 함수 $\Theta_t : H_n(K; R) \to R$가 정확히 하나 있고, 그것은 $R$-준동형이다. $\operatorname{Ran} \Theta_t = A$이고 $\operatorname{Ker} \Theta_t = \operatorname{Ran} J_n$이다.
   - (iii) $H_n(K'; R)$가 영가군이면 $\Theta_t$는 $H_n(K; R)$에서 $A$로의 동형사상이고, $H_n(K; R) \cong A$이다. 여기서 $A$는 $R$의 부분가군으로 본다.
5. (두 극단)
   - (i) $b \in B'_{n-1}$이면 $J_{n-1}$은 동형사상이고 $A = R$이다. 이때 $H_n(K'; R)$가 영가군이면 $H_n(K; R) \cong R$이다.
   - (ii) 모든 $a \in R$에서 $a$를 $a(b + B'_{n-1})$로 보내는 함수 $R \to H_{n-1}(K'; R)$가 단사이면 $A = \{0\}$이고 $J_n$은 동형사상이다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Notation is as in the earlier entries; $J^{L,K}_p$ is the map induced by inclusion from the entry on elementary collapses. Let $K$ be a simplicial complex, $n \ge 1$, and $t \in K^{(n)}$ a maximal simplex of $K$. Put $K' = K - \{t\}$, $j_p = j_{K'^{(p)}, K^{(p)}}$, $J_p = J^{K',K}_p$ and $B'_p = B_p(K'; R)$.

1. (Subcomplex and chains) (i) $K'$ is a nonempty subcomplex of $K$; $K'^{(n)} = K^{(n)} - \{t\}$, and for $p \ne n$, $K'^{(p)} = K^{(p)}$ and $j_p$ is the identity. (ii) $b = \partial^K_n(e_t)$ lies in $Z_{n-1}(K'; R)$. (iii) Every $c \in C_n(K; R)$ satisfies $c - c(t)e_t = j_n(c')$ for a unique $c' \in C_n(K'; R)$, and $\partial^K_n(c) = \partial^{K'}_n(c') + c(t)b$. (iv) $\partial^K_{n+1}(d)(t) = 0$ for all $d \in C_{n+1}(K; R)$.
2. (Other dimensions) For $p \notin \{n-1, n\}$, the cycles, boundaries and homology of $K'$ and $K$ in dimension $p$ coincide and $J_p$ is the identity.
3. (Dimension $n - 1$) $Z_{n-1}(K'; R) = Z_{n-1}(K; R)$ and $B_{n-1}(K; R) = B'_{n-1} + Rb$. $J_{n-1}$ is surjective with kernel $R(b + B'_{n-1})$, so $H_{n-1}(K; R) \cong H_{n-1}(K'; R)/R(b + B'_{n-1})$.
4. (Dimension $n$) Let $A = \operatorname{Ann}_R(b + B'_{n-1})$. (i) $J_n$ is injective. (ii) There is exactly one function $\Theta_t : H_n(K; R) \to R$ with $\Theta_t(c + B_n(K; R)) = c(t)$; it is an $R$-homomorphism with image $A$ and kernel $\operatorname{Ran} J_n$. (iii) If $H_n(K'; R) = 0$, then $\Theta_t$ is an isomorphism onto $A$.
5. (Two extremes) (i) If $b \in B'_{n-1}$, then $J_{n-1}$ is an isomorphism and $A = R$; if moreover $H_n(K'; R) = 0$, then $H_n(K; R) \cong R$. (ii) If $a \mapsto a(b + B'_{n-1})$ is injective, then $A = \{0\}$ and $J_n$ is an isomorphism.

The proof uses the rules of integer arithmetic.
:::

## 직관

극대 단체 $t$ 하나를 붙이면 일은 차원 $n - 1$과 $n$에서만 일어납니다. 새 $n$-사슬 $e_t$가 생기고, 그 경계 $b$가 새로 경계가 됩니다. 그래서 차원 $n - 1$에서는 $b$의 류가 $0$이 되도록 나눈 몫이 남습니다. 삼각형의 둘레에 삼각형을 붙이면 둘레의 사이클이 메워져 $H_1$이 없어지는 것이 이 경우입니다.

차원 $n$에서는 $t$를 쓰는 새 순환이 생길 수 있습니다. $c$가 $t$에서 값 $a$를 갖는 순환이면 $c$의 나머지가 $-ab$의 짝이 되어야 하므로, $ab$가 원래부터 $K'$의 경계여야 합니다. 그런 $a$가 정확히 $b$의 류의 소멸 아이디얼 $A$입니다. 사면체의 둘레에서 삼각형 하나를 빼면 $b$가 이미 경계여서 $A = R$이 되고, 그 삼각형을 다시 붙이면 $H_2$에 $R$ 하나가 생깁니다. 반대로 $b$의 류가 어떤 $0$이 아닌 스칼라를 곱해도 $0$이 되지 않으면 새 순환이 생기지 않습니다.

$t$가 극대라는 가정은 두 군데에 쓰입니다. $K - \{t\}$가 부분 복합체가 되는 것과, $(n+1)$-사슬의 경계가 $t$에서 늘 값 $0$이라는 것입니다.

## 증명

:::idea
$t$를 빼도 바뀌는 사슬군은 $C_n$ 하나뿐이고, $C_n(K; R)$의 원소는 $t$에서의 값 $a$와 $K'$의 사슬 $c'$로 쪼개집니다. 경계는 $\partial c' + ab$입니다. 이 한 식에서 차원 $n - 1$의 경계가 $Rb$만큼 늘어나는 것, 차원 $n$의 순환이 $ab \in B'_{n-1}$인 $a$로 읽히는 것이 모두 나옵니다.
:::

:::proof
**(1)의 증명.** (i) $K' \subseteq K$이다. $\rho \in K'$이고 $\rho'$이 $\rho$의 공집합이 아닌 부분집합이면 $\rho' \in K$이다. $\rho' = t$이면 $t \subseteq \rho$이고 $t$가 극대이므로 $\rho = t$가 되어 $\rho \in K'$과 어긋난다. 따라서 $\rho' \in K'$이고, [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)에 의해 $K'$은 부분 복합체이다. $|t| = n + 1 \ge 2$이므로 $v \in t$를 하나 잡으면 $\{v\}$는 $t$의 공집합이 아닌 부분집합이고 $t$와 다르므로([[subset-of-finite-set|유한집합의 부분집합]]) $\{v\} \in K'$이다. 부분 복합체와 뼈대의 (1)의 (ii)에 의해 $K'^{(p)} = K' \cap K^{(p)}$이고, $t \in K^{(n)}$이므로 $K'^{(p)}$에 대한 두 등식이 나온다. $p \ne n$이면 $j_p = j_{K^{(p)}, K^{(p)}}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (iii)에 의해 항등함수이다.

(ii) [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial^K_{n-1}(b) = 0$이므로 $b \in Z_{n-1}(K; R)$이다. $j_{n-1}$은 항등함수이므로 [[cycles-and-boundaries|순환과 경계]]의 (5)에 의해 $b \in Z_{n-1}(K'; R)$이다.

(iii) $c - c(t)e_t$는 $t$에서 값 $c(t) - c(t) = 0$을 갖는다. $K^{(n)} - K'^{(n)} = \{t\}$이므로 [[chain-group|사슬군]]의 (5)에 의해 $c - c(t)e_t = j_n(c')$인 $c'$이 있고, $j_n$이 단사이므로 하나뿐이다. [[boundary-map|경계 사상]]의 (6)과 $j_{n-1}$이 항등함수라는 것에 의해 $\partial^K_n(j_n(c')) = \partial^{K'}_n(c')$이므로
$$
\begin{aligned}
\partial^K_n(c) &= \partial^K_n\bigl(j_n(c')\bigr) + c(t)\,\partial^K_n(e_t) \\
&= \partial^{K'}_n(c') + c(t)\,b
\end{aligned}
$$
이다.

(iv) $n + 1 \ge 1$이므로 경계 사상의 (2)의 (iii)을 $t \in K^{(n)}$에 쓰면 $\partial^K_{n+1}(d)(t)$는 $A_t = \{v \in V(K) - t : t \cup \{v\} \in K\}$ 위의 합이다. $v \in A_t$이면 $t \cup \{v\}$는 $t$를 진부분집합으로 품는 $K$의 단체이므로 $t$가 극대라는 것과 어긋난다. 따라서 $A_t = \emptyset$이고 그 합은 $0$이다.

**(2)의 증명.** $p \notin \{n-1, n\}$이면 $p \ne n$이고 $p + 1 \ne n$이므로 (1)의 (i)에 의해 $j_p$와 $j_{p+1}$이 항등함수이다. 순환과 경계의 (5)에 의해 $Z_p(K'; R) = Z_p(K; R)$이고, 경계 사상의 (6)에 의해 $\partial^K_{p+1} = \partial^{K'}_{p+1}$이므로 두 경계 사상의 상 $B_p$가 같다. 따라서 [[simplicial-homology|단체 호몰로지]]의 정의에 의해 $H_p(K'; R)$와 $H_p(K; R)$는 같은 몫가군이고, $J_p$는 모든 $z + B'_p$를 $z + B'_p$로 보내므로 항등함수이다. [[module-homomorphism|가군 준동형과 동형사상]]의 (3)에 의해 그것은 동형사상이다.

**(3)의 증명.** $j_{n-1}$이 항등함수이므로 순환과 경계의 (5)에 의해 $Z_{n-1}(K'; R) = Z_{n-1}(K; R)$이다. (1)의 (iii)에 의해 $B_{n-1}(K; R)$의 모든 원소 $\partial^K_n(c)$는 $\partial^{K'}_n(c') + c(t)b \in B'_{n-1} + Rb$이다. 거꾸로 $c' \in C_n(K'; R)$이고 $r \in R$이면 $c = j_n(c') + re_t$에 (1)의 (iii)을 쓰면($c(t) = r$이고 $c - re_t = j_n(c')$) $\partial^{K'}_n(c') + rb = \partial^K_n(c) \in B_{n-1}(K; R)$이다. 따라서 $B_{n-1}(K; R) = B'_{n-1} + Rb$이다.

$J_{n-1}$은 $z + B'_{n-1}$을 $z + B_{n-1}(K; R)$로 보내고, $Z_{n-1}(K'; R) = Z_{n-1}(K; R)$이므로 전사이다. [[quotient-module|몫가군]]의 (2)에 의해 $z + B'_{n-1} \in \operatorname{Ker} J_{n-1}$인 것은 정확히 $z \in B'_{n-1} + Rb$일 때, 곧 $z = y + rb$($y \in B'_{n-1}$, $r \in R$)로 쓸 수 있을 때이고, 그것은 정확히 $z + B'_{n-1} = r(b + B'_{n-1})$인 $r$이 있을 때이다. 따라서 $\operatorname{Ker} J_{n-1} = R(b + B'_{n-1})$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 마지막 동형이 나온다.

**(4)의 증명.** (i) $y \in Z_n(K'; R)$이고 $J_n(y + B'_n) = 0$이라 하자. 몫가군의 (2)에 의해 $j_n(y) = \partial^K_{n+1}(d)$인 $d \in C_{n+1}(K; R)$가 있다. $j_{n+1}$이 항등함수이므로 경계 사상의 (6)에 의해 $\partial^K_{n+1}(d) = j_n\bigl(\partial^{K'}_{n+1}(d)\bigr)$이고, $j_n$이 단사이므로 $y = \partial^{K'}_{n+1}(d) \in B'_n$이다. 따라서 $\operatorname{Ker} J_n = \{0\}$이고 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $J_n$은 단사이다.

(ii) 유한집합 위의 자유 가군의 (2)에 의해 $c$를 $c(t)$로 보내는 함수 $C_n(K; R) \to R$는 $R$-준동형이고, 그것을 $Z_n(K; R)$로 제한한 $\theta$도 $R$-준동형이다(가군 준동형과 동형사상의 (5)의 (i)). (1)의 (iv)에 의해 $B_n(K; R) \subseteq \operatorname{Ker} \theta$이므로 가군의 제1 동형 정리의 (1)의 (i)에 의해 $\Theta_t$가 정확히 하나 있고 $R$-준동형이며, 그 항목의 (1)의 (iii)에 의해 $\operatorname{Ran} \Theta_t = \operatorname{Ran} \theta$이다.

$\operatorname{Ran} \theta = A$임을 보이자. $c \in Z_n(K; R)$이고 $a = c(t)$이면 (1)의 (iii)에 의해 $0 = \partial^{K'}_n(c') + ab$이므로 $ab = \partial^{K'}_n(-c') \in B'_{n-1}$이고, 몫가군의 (2)에 의해 $a(b + B'_{n-1}) = ab + B'_{n-1}$은 영원이므로 $a \in A$이다. 거꾸로 $a \in A$이면 $ab \in B'_{n-1}$이므로 $ab = \partial^{K'}_n(d')$인 $d' \in C_n(K'; R)$가 있다. $c = ae_t - j_n(d')$로 두면 $c(t) = a$이고 $c - ae_t = j_n(-d')$이므로 (1)의 (iii)에 의해 $\partial^K_n(c) = \partial^{K'}_n(-d') + ab = 0$이다. 곧 $c \in Z_n(K; R)$이고 $\theta(c) = a$이다.

$\operatorname{Ker} \Theta_t = \operatorname{Ran} J_n$임을 보이자. $c \in Z_n(K; R)$이고 $\Theta_t(c + B_n(K; R)) = c(t) = 0$이면 사슬군의 (5)에 의해 $c = j_n(y)$인 $y \in C_n(K'; R)$가 있고, 순환과 경계의 (5)에 의해 $y \in Z_n(K'; R)$이므로 $c + B_n(K; R) = J_n(y + B'_n)$이다. 거꾸로 $y \in Z_n(K'; R)$이면 $j_n(y)$는 $t$에서 값이 $0$이므로 $\Theta_t(J_n(y + B'_n)) = j_n(y)(t) = 0$이다.

(iii) $H_n(K'; R)$가 영가군이면 $\operatorname{Ran} J_n = \{0\}$이므로 (ii)에 의해 $\operatorname{Ker} \Theta_t = \{0\}$이고 $\Theta_t$는 단사이다. 가군 준동형의 핵과 상에 의해 $A = \operatorname{Ran} \Theta_t$는 $R$의 부분가군이고, $\Theta_t$를 공역 $A$로 본 것은 단사이고 전사인 $R$-준동형이므로(가군 준동형과 동형사상의 (5)의 (ii)) 동형사상이다.

**(5)의 증명.** (i) $b \in B'_{n-1}$이면 $Rb \subseteq B'_{n-1}$이므로 (3)에 의해 $\operatorname{Ker} J_{n-1} = R(b + B'_{n-1}) = \{0\}$이다. $J_{n-1}$은 전사이고 단사이므로(가군 준동형의 핵과 상의 (3)) 동형사상이다. 모든 $a \in R$에서 $ab \in B'_{n-1}$이므로 $A = R$이고, 나머지는 (4)의 (iii)이다.

(ii) $a \in A$이면 $a(b + B'_{n-1}) = 0 = 0(b + B'_{n-1})$이고 가정에 의해 $a = 0$이다. 따라서 $A = \{0\}$이고 (4)의 (ii)에 의해 $\operatorname{Ran} J_n = \operatorname{Ker} \Theta_t = H_n(K; R)$이다. 곧 $J_n$은 전사이고, (4)의 (i)에 의해 단사이므로 동형사상이다.
:::

## 예시와 반례

:::example[삼각형의 둘레에 삼각형을 붙이기]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$에서 $t = \{0, 1, 2\}$는 극대 단체이고 $n = 2$이며, $K' = T - \{t\}$는 단체의 둘레 $P$입니다. $b = \partial_2(e_t) = e_{\{1,2\}} - e_{\{0,2\}} + e_{\{0,1\}}$입니다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)에 의해 $B_1(P; R) = \{0\}$이고 $r$을 $rb + B_1(P; R)$로 보내는 함수가 $R$에서 $H_1(P; R)$로의 동형사상이며, $H_2(P; R)$는 영가군입니다.

- (3)에 의해 $H_1(T; R) \cong H_1(P; R)/R(b + B_1(P; R))$인데, $R(b + B_1(P; R))$는 $H_1(P; R)$ 전체이므로 [[quotient-module|몫가군]]의 (5)에 의해 영가군입니다.
- $r$을 $r(b + B_1(P; R))$로 보내는 함수가 단사이므로 (5)의 (ii)에 의해 $A = \{0\}$이고 $J_2$는 동형사상입니다. 곧 $H_2(T; R) \cong H_2(P; R)$는 영가군입니다.

[[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)에서 본 대로 $T$는 비순환입니다.
:::

:::example[사면체의 둘레에서 삼각형 하나를 빼기]
$\{0, 1, 2, 3\}$ 위의 단체의 둘레 $E$는 그 집합의 공집합이 아니고 원소가 $4$개가 아닌 부분집합 전체입니다. $E$에는 원소가 $4$개인 단체가 없으므로 $t = \{1, 2, 3\}$은 극대 단체이고 $n = 2$입니다. $K' = E - \{t\}$는 $\{1, 2, 3\}$ 위의 단체의 둘레 $P'$에 대한 뿔 $\operatorname{Cone}_0(P')$와 같습니다. 두 쪽 모두 $\{0, 1, 2, 3\}$의 부분집합 가운데 원소가 $1$, $2$, $3$개인 것에서 $\{1, 2, 3\}$을 뺀 것 전체이기 때문입니다.

뿔 연산자와 뿔의 비순환성의 (4)에 의해 $K'$은 비순환이므로 $H_1(K'; R)$와 $H_2(K'; R)$는 영가군이고, [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $Z_1(K'; R) = B_1(K'; R)$입니다. 따라서 $1$-순환 $b = \partial_2(e_t)$는 $K'$의 경계이고, (5)의 (i)에 의해 $H_2(E; R) \cong R$입니다. (3)에 의해 $H_1(E; R)$는 영가군의 몫이므로 영가군입니다. 이것은 단체의 둘레의 호몰로지의 (2)를 $n = 3$에 쓴 결과와 같습니다.
:::

:::counterexample[꽉 찬 삼각형에서 변 하나만 빼기]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$에서 변 $\{0, 1\}$은 $\{0, 1, 2\}$에 들어 있으므로 극대 단체가 아닙니다. $T - \{\{0, 1\}\}$은 $\{0, 1, 2\}$를 품지만 그 부분집합 $\{0, 1\}$을 품지 않으므로 단체 복합체가 아니고, 이 항목을 쓸 수 없습니다. 극대 단체를 빼는 것이 아니면 [[elementary-collapse|기본 붕괴와 호몰로지]]처럼 더 큰 단체를 함께 빼야 합니다.
:::

## 확인 질문

:::check[$H_{n-1}(K'; R)$가 $u + B'_{n-1}$ 하나로 생성되고 $r$을 $r(u + B'_{n-1})$로 보내는 함수가 단사이며, $b = 2u$이고 $H_n(K'; R)$가 영가군이라 합시다. $R = \mathbb{Z}$와 $R = \mathbb{Z}_2$에서 $H_{n-1}(K; R)$와 $H_n(K; R)$는 무엇과 동형입니까?]
$r$을 $r(u + B'_{n-1})$로 보내는 함수는 $R$에서 $H_{n-1}(K'; R)$로의 동형사상이고 그 역함수는 부분가군 $R(b + B'_{n-1}) = R(2u + B'_{n-1})$를 $2R$로 옮기므로, (3)에 의해 $H_{n-1}(K; R) \cong R/2R$입니다. (4)의 (iii)에 의해 $H_n(K; R) \cong A = \{a \in R : 2a = 0\}$입니다. $R = \mathbb{Z}$이면 $H_{n-1} \cong \mathbb{Z}/2\mathbb{Z}$이고 $A = \{0\}$이며, $R = \mathbb{Z}_2$이면 $2 = 0$이므로 $2R = \{0\}$이어서 $H_{n-1} \cong \mathbb{Z}_2$이고 $A = \mathbb{Z}_2$입니다.
:::

:::check[(5)의 (ii)의 가정은 "$b + B'_{n-1}$이 영원이 아니다"와 같습니까?]
아닙니다. $R = \mathbb{Z}$이고 $b + B'_{n-1}$이 $2(b + B'_{n-1}) = 0$인 영원이 아닌 원소이면 $2$와 $0$이 같은 곳으로 가므로 그 함수는 단사가 아니고, $A$는 $2$를 품습니다. 이때 $\Theta_t$의 상은 $\{0\}$이 아니므로 $J_n$은 전사가 아닙니다.
:::
