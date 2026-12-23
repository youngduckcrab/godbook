---
title: 대칭군의 분기 규칙
title_en: Branching rule for symmetric groups
aliases: [분기 규칙, 슈페히트 표현의 제한, branching rule, restriction of Specht representations]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: n 을 고정하는 치환의 부분군으로 슈페히트 표현을 제한하면, 영 그림에서 떼어 낼 수 있는 칸마다 그 칸을 뗀 모양의 슈페히트 표현이 하나씩 나온다. 영 부분군의 불변 벡터의 차원을 비교해 증명하고, 지표의 등식과 제한이 기약인 모양, 여러 번 제한했을 때의 개수를 얻는다.
requires: [integer-partition, young-diagram, standard-young-tableau, semistandard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, finite-sums-in-a-ring, subgroup, symmetric-group, order-of-symmetric-group, group-homomorphism, group-isomorphism, representation-of-a-group, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, irreducibility-criterion, character-of-a-representation, character-determines-representation, class-function, multiplicity-of-irreducible-representation, young-permutation-representation, specht-representation, irreducible-representations-of-symmetric-group, standard-basis-theorem, youngs-rule, representations-determined-by-young-subgroups, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.16 Problems, Problem 4.50 (a), Problem 4.52 (b) (p.63)"
    checked: original
    note: "Problem 4.50 (a) 가 (3)의 분해를 증명하라는 문제이다. 출처는 S_{n-1} 을 S_n 의 부분군으로 보고 ResV_μ 를, μ 에서 칸 하나를 뗀 그림 전체 R(μ) 에 걸친 직합으로 적는다. 이 항목은 n 을 고정하는 치환의 부분군과 S_{n-1} 을 동형으로 잇고, 증명은 영 부분군의 불변 벡터의 차원으로 한다. Problem 4.52 (b)는 1 을 옮기는 호환의 합이 슈페히트 표현 위에서 스칼라로 작용하는 것이 정확히 그림이 직사각형일 때라는 것을 묻는다. (5)와 같은 직사각형의 조건이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.5. Wreath products, Corollary 4.5.3, Example 4.5.4 와 그 증명 (p.129)"
    checked: original
    note: "Corollary 4.5.3 은 대칭군과 유한군 Γ 의 화환곱의 기약 지표에 대한 분기 규칙이고, 출처가 'branching rule' 이라 부른다. Γ 가 자명한 군이면 (4)의 등식이다. 출처의 증명은 대칭함수의 여곱셈을 쓴다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.3. A filtration for Specht modules, Theorem 2.2 (p.5), Corollary 2.9 의 증명의 식 (2.5) (p.9)"
    checked: original
    note: "Theorem 2.2 는 S^λ 를 S_m × S_n 으로 제한한 것에, 크기 m 인 부분분할 μ 마다 한 번씩 나오는 몫을 갖는 부분가군의 열이 있다는 정리이다. n = 1 이고 복소수 위에서 보면 (3)이고, 지표로 적은 (2.5)는 (4)가 된다. 출처는 정수 위의 가군에서 기운 모양의 폴리타블로이드로 증명한다."
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "4. Module structure, Theorem 4.2 의 증명, 식 (4.18), (4.19)와 다음 문장 (p.18)"
    checked: original
    note: "S^λ 를 S_{n-k} 로 제한한 것에 자명한 성분이 있는 것은 정확히 λ_1 ≥ n − k 일 때라는 것을 분기 규칙에서 얻는다. (6)에서 m = n − k, μ = (m)인 경우에 N(λ, μ)가 0 이 아닐 조건이다. 출처는 분기 규칙을 다른 책에서 인용한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할은 [[integer-partition|수의 분할과 합성열]], 떼어 낼 수 있는 칸 $c$와 $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]], $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 부분군으로의 제한 $\rho|_H$와 준동형으로 끌어올린 표현은 [[representation-examples|표현의 예]]의 (5), 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이고, $S^\lambda$의 준동형을 $\rho_\lambda$로 쓴다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**끌어올린 표현의 표기.** $G$, $G'$이 유한군이고 $\varphi : G \to G'$이 군 준동형이며 $(V, \sigma)$가 $G'$의 표현이면, $G$의 표현 $(V, \sigma \circ \varphi)$를 $\varphi^{*}V$로 쓴다.

다음이 성립한다. (2)–(6)에서 $n \ge 2$이고 $\lambda$는 $n$의 분할이다.

1. (동형사상으로 끌어올리기) $\varphi : G \to G'$이 유한군의 동형사상이고 $V$, $W$가 $G'$의 표현이라 하자.
   - (i) $\varphi^{*}V$의 지표는 $\chi_V \circ \varphi$이다. 이 문장은 $\varphi$가 준동형이기만 해도 성립한다.
   - (ii) $\langle \chi_V \circ \varphi, \chi_W \circ \varphi \rangle_G = \langle \chi_V, \chi_W \rangle_{G'}$이다.
   - (iii) $V \cong W$인 것은 정확히 $\varphi^{*}V \cong \varphi^{*}W$일 때이다. $V$가 기약 표현인 것은 정확히 $\varphi^{*}V$가 기약 표현일 때이다. $W$가 기약 표현이면 $V$에서 $W$의 기약 성분의 개수는 $\varphi^{*}V$에서 $\varphi^{*}W$의 기약 성분의 개수와 같다.
   - (iv) $G$의 모든 표현은 $G'$의 어떤 표현 $V$에 대한 $\varphi^{*}V$이다.
2. ($n$을 고정하는 치환) $H = \{\sigma \in S_n : \sigma(n) = n\}$은 $S_n$의 부분군이고, $\sigma \in H$에 $\sigma$를 $\{1, \dots, n-1\}$로 제한한 치환을 대응시키는 $r : H \to S_{n-1}$은 군의 동형사상이다. $n - 1$의 분할 $\nu$마다 $r^{*}S^\nu$는 $H$의 기약 표현이고, $H$의 모든 기약 표현은 $r^{*}S^\nu$ 가운데 정확히 하나와 동형이다.
3. (분기 규칙) $\lambda$에서 떼어 낼 수 있는 칸을 겹치지 않게 모두 늘어놓은 열을 $c_1, \dots, c_k$라 하면 $k \ge 1$이고
   $$
   (S^\lambda, \rho_\lambda|_H) \cong \bigoplus_{i=1}^{k} r^{*}S^{\lambda - c_i}
   $$
   이다. $\lambda - c_1, \dots, \lambda - c_k$는 서로 다르므로 오른쪽의 표현은 어느 둘도 동형이 아니다. 곧 $n - 1$의 분할 $\nu$에 대하여 $(S^\lambda, \rho_\lambda|_H)$에서 $r^{*}S^\nu$의 기약 성분의 개수는, $\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 있으면 $1$이고 없으면 $0$이다.
4. (지표) $\sigma \in H$이면
   $$
   \chi^\lambda(\sigma) = \sum_{c} \chi^{\lambda - c}(r(\sigma))
   $$
   이다. 합은 $\lambda$에서 떼어 낼 수 있는 칸 $c$ 전체에 걸친다.
5. (제한이 기약인 경우) $(S^\lambda, \rho_\lambda|_H)$가 기약 표현인 것은 정확히 $\lambda$의 항이 모두 같을 때, 곧 $[\lambda]$가 직사각형일 때이다.
6. (여러 번 제한하기) $1 \le m < n$이고 $\mu$가 $m$의 분할이라 하자. $H_m = \{\sigma \in S_n : m < x \le n \text{이면 } \sigma(x) = x\}$이고, $r_m : H_m \to S_m$은 $\sigma$를 $\{1, \dots, m\}$으로 제한한 치환을 대응시키는 동형사상이다. $N(\lambda, \mu)$를, $\lambda$에서 시작해 떼어 낼 수 있는 칸을 한 번에 하나씩 떼어 $\mu$로 끝나는 분할의 열 $\lambda = \lambda^{(n)}, \lambda^{(n-1)}, \dots, \lambda^{(m)} = \mu$의 개수라 하자. 그러면 $(S^\lambda, \rho_\lambda|_{H_m})$에서 $r_m^{*}S^\mu$의 기약 성분의 개수는 $N(\lambda, \mu)$이다. 특히 $m = 1$이면 $N(\lambda, (1)) = f^\lambda$이다.

기호 $\varphi^{*}V$, $H$, $r$는 이 항목을 인용하는 항목에서도 그 자리에서 밝히고 쓴다. $H_m$, $r_m$, $N(\lambda, \mu)$는 이 항목에서만 쓴다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Partitions, removable cells $c$ and $\lambda - c$, the number $f^\lambda$, representations, restriction $\rho|_H$, isomorphism $\cong$, direct sums, irreducible representations, characters $\chi_V$ and multiplicities are as in their entries. $S^\lambda$ is the Specht representation, $\rho_\lambda$ its homomorphism and $\chi^\lambda$ its character. Real numbers in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

**Notation for pulled back representations.** If $\varphi : G \to G'$ is a homomorphism of finite groups and $(V, \sigma)$ is a representation of $G'$, we write $\varphi^{*}V$ for the representation $(V, \sigma \circ \varphi)$ of $G$.

The following hold. In (2)–(6), $n \ge 2$ and $\lambda$ is a partition of $n$.

1. (Pulling back along an isomorphism) Let $\varphi : G \to G'$ be an isomorphism of finite groups and $V$, $W$ representations of $G'$.
   - (i) The character of $\varphi^{*}V$ is $\chi_V \circ \varphi$. This needs only that $\varphi$ is a homomorphism.
   - (ii) $\langle \chi_V \circ \varphi, \chi_W \circ \varphi \rangle_G = \langle \chi_V, \chi_W \rangle_{G'}$.
   - (iii) $V \cong W$ exactly when $\varphi^{*}V \cong \varphi^{*}W$. $V$ is irreducible exactly when $\varphi^{*}V$ is. If $W$ is irreducible, the multiplicity of $W$ in $V$ equals that of $\varphi^{*}W$ in $\varphi^{*}V$.
   - (iv) Every representation of $G$ is $\varphi^{*}V$ for some representation $V$ of $G'$.
2. (Permutations fixing $n$) $H = \{\sigma \in S_n : \sigma(n) = n\}$ is a subgroup of $S_n$, and the map $r : H \to S_{n-1}$ restricting $\sigma$ to $\{1, \dots, n-1\}$ is an isomorphism of groups. For each partition $\nu$ of $n - 1$, $r^{*}S^\nu$ is an irreducible representation of $H$, and every irreducible representation of $H$ is isomorphic to exactly one $r^{*}S^\nu$.
3. (Branching rule) If $c_1, \dots, c_k$ lists the removable cells of $\lambda$ without repetition, then $k \ge 1$ and
   $$
   (S^\lambda, \rho_\lambda|_H) \cong \bigoplus_{i=1}^{k} r^{*}S^{\lambda - c_i}.
   $$
   The partitions $\lambda - c_1, \dots, \lambda - c_k$ are distinct, so no two representations on the right are isomorphic. That is, for a partition $\nu$ of $n - 1$ the multiplicity of $r^{*}S^\nu$ in $(S^\lambda, \rho_\lambda|_H)$ is $1$ if $\nu = \lambda - c$ for some removable cell $c$, and $0$ otherwise.
4. (Characters) If $\sigma \in H$, then
   $$
   \chi^\lambda(\sigma) = \sum_{c} \chi^{\lambda - c}(r(\sigma)),
   $$
   the sum being over all removable cells $c$ of $\lambda$.
5. (When the restriction is irreducible) $(S^\lambda, \rho_\lambda|_H)$ is irreducible exactly when all parts of $\lambda$ are equal, that is, when $[\lambda]$ is a rectangle.
6. (Restricting several times) Let $1 \le m < n$ and let $\mu$ be a partition of $m$. Let $H_m = \{\sigma \in S_n : \sigma(x) = x \text{ for } m < x \le n\}$ and let $r_m : H_m \to S_m$ be the isomorphism restricting $\sigma$ to $\{1, \dots, m\}$. Let $N(\lambda, \mu)$ be the number of sequences of partitions $\lambda = \lambda^{(n)}, \lambda^{(n-1)}, \dots, \lambda^{(m)} = \mu$ in which each term arises from the previous one by removing one removable cell. Then the multiplicity of $r_m^{*}S^\mu$ in $(S^\lambda, \rho_\lambda|_{H_m})$ is $N(\lambda, \mu)$. In particular $N(\lambda, (1)) = f^\lambda$ for $m = 1$.

The symbols $\varphi^{*}V$, $H$, $r$ are also used in entries citing this one, where they are recalled; $H_m$, $r_m$, $N(\lambda, \mu)$ are used only here. For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation accepted in the statement of the well-ordering principle.
:::

## 직관

표준 타블로에서 가장 큰 글자 $n$은 늘 떼어 낼 수 있는 칸에 있고, 그 칸을 떼면 글자가 하나 적은 표준 타블로가 남습니다. 그래서 $f^\lambda = \sum_c f^{\lambda - c}$입니다. $f^\lambda$는 $S^\lambda$의 차원이므로 이 점화식은 표현이 칸마다 하나씩 나뉘는 모습의 그림자처럼 보입니다. 분기 규칙은 정말로 그렇다고 말합니다. $n$을 움직이지 않는 치환만 남기면 $S^\lambda$는 칸을 하나 뗀 모양의 슈페히트 표현들로 나뉩니다.

차원이 맞는다는 것만으로는 어느 표현이 나오는지 알 수 없습니다. 증명은 차원 하나 대신 영 부분군마다 잰 불변 벡터의 차원을 모두 비교합니다. $S_{n-1}$의 영 부분군 $S_\mu$는 $S_n$에서 보면 혼자 있는 $n$을 한 조각으로 더한 영 부분군입니다. 그래서 그 불변 벡터의 차원은 내용이 $\mu$에 $1$을 하나 붙인 것인 코스트카 수이고, 마지막 글자가 한 번만 나오는 준표준 타블로에서 그 글자의 칸을 떼면 같은 합이 나옵니다.

(3)에서 같은 표현이 두 번 나오지 않는다는 점도 눈여겨볼 만합니다. 한 번 제한할 때에는 서로 다른 칸이 서로 다른 모양을 남깁니다. 두 번 이상 제한하면 떼는 순서가 달라도 같은 모양에 이를 수 있어서 (6)의 개수 $N(\lambda, \mu)$가 $1$보다 커지기도 합니다.

## 증명

:::idea
$(S^\lambda, \rho_\lambda|_H)$를 $S_{n-1}$의 표현으로 옮긴 다음, 모든 $\mu$에서 $S_\mu$의 불변 벡터의 차원을 양쪽에서 구해 비교한다.
:::

:::hint
$H$의 원소 $\sigma$에서 $r(\sigma) \in S_\mu$인 것은 $\sigma$가 어느 합성열의 영 부분군에 드는 것과 같은가?
:::

:::hint
$\alpha = (\mu_1, \dots, \mu_\ell, 1)$이면 $K_{\lambda, \alpha} = \sum_c K_{\lambda - c, \mu}$이다.
:::

:::proof
**(1)의 증명.** (i) $g \in G$에서 $\varphi^{*}V$의 지표의 값은 $\operatorname{tr} \sigma(\varphi(g)) = \chi_V(\varphi(g))$이다.

(ii) $\varphi$가 전단사이므로 $|G| = |G'|$이고, [[class-function|류함수와 그 내적]]의 정의에서 합을 $\varphi$로 옮기면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3))
$$
\begin{aligned}
&\langle \chi_V \circ \varphi, \chi_W \circ \varphi \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} \chi_V(\varphi(g))\,\overline{\chi_W(\varphi(g))} \\
&\quad = \frac{1}{|G'|} \sum_{g' \in G'} \chi_V(g')\,\overline{\chi_W(g')}
\end{aligned}
$$
이다.

(iii) $\varphi$가 전사이므로 $\chi_V = \chi_W$인 것은 정확히 $\chi_V \circ \varphi = \chi_W \circ \varphi$일 때이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)을 $G'$과 $G$에 쓰면 첫 문장이 된다. [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 $V$가 기약인 것은 정확히 $\langle \chi_V, \chi_V \rangle_{G'} = 1$일 때이고, (ii)에 의해 이것은 $\langle \chi_V \circ \varphi, \chi_V \circ \varphi \rangle_G = 1$, 곧 $\varphi^{*}V$가 기약인 것과 같다. 기약 성분의 개수의 (2)에 의해 두 개수는 (ii)의 양쪽이다.

(iv) $(V, \sigma)$가 $G$의 표현이면 $(V, \sigma \circ \varphi^{-1})$은 $G'$의 표현이고, 이것을 $\varphi$로 끌어올린 것은 $(V, \sigma)$이다.

**(2)의 증명.** [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (1)의 (ii)에서 $X = \{1, \dots, n\}$, $y = n$으로 두면 $H$는 부분군이고 $r$는 전단사이다. $\sigma, \tau \in H$이고 $1 \le x \le n - 1$이면 $\tau(x) \le n - 1$이므로 $r(\sigma\tau)(x) = \sigma(\tau(x)) = r(\sigma)(r(\tau)(x))$이고, $r$는 준동형이다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)과 (5)에 의해 $S_{n-1}$의 기약 표현은 $S^\nu$ 가운데 정확히 하나와 동형이므로, (1)의 (iii)과 (iv)에서 나머지가 나온다.

**(3)의 증명.** 영 그림과 켤레 분할의 (4)에 의해 $k \ge 1$이다. $[\lambda - c_i] = [\lambda] - \{c_i\}$이므로 $\lambda - c_i$들은 서로 다르다. $S_{n-1}$의 표현
$$
\begin{gathered}
V = (S^\lambda, \rho_\lambda|_H \circ r^{-1}), \\
W = \bigoplus_{i=1}^{k} S^{\lambda - c_i}
\end{gathered}
$$
를 생각한다. $\mu = (\mu_1, \dots, \mu_\ell)$을 $n - 1$의 분할이라 하고 $\alpha = (\mu_1, \dots, \mu_\ell, 1)$이라 한다. 두 표현에서 $S_\mu$의 불변 벡터의 공간의 차원이 같다는 것을 보인다.

*$V$의 쪽.* [[young-permutation-representation|영 부분군과 순열 표현]]의 (2)에 의해 $S_\alpha$는 $1 \le i \le \ell + 1$에서 $\sigma(B_i) = B_i$인 $\sigma \in S_n$ 전체이다. 여기서 $B_1, \dots, B_\ell$은 $\mu$로 정한 조각과 같고 $B_{\ell+1} = \{n\}$이다. $\sigma(\{n\}) = \{n\}$인 것은 $\sigma \in H$인 것이고, 그때 $i \le \ell$에서 $\sigma(B_i) = r(\sigma)(B_i)$이다. 따라서 $S_\alpha = \{\sigma \in H : r(\sigma) \in S_\mu\}$이고 $V^{S_\mu} = (S^\lambda)^{S_\alpha}$이다. [[youngs-rule|영의 규칙]]의 (1)과 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (5)의 (ii), (iii)에 의해
$$
\begin{aligned}
\dim_{\mathbb{C}} V^{S_\mu} &= K_{\lambda, \alpha} \\
&= \sum_{i=1}^{k} K_{\lambda - c_i, \mu}
\end{aligned}
$$
이다.

*$W$의 쪽.* 표현의 직합의 (2)에 의해 $W$는 $S^{\lambda - c_i}$와 동형인 기약인 불변 부분공간 $k$개의 내부 직합이다. $\lambda - c_i$들이 서로 다르므로 $W$에서 $S^\nu$의 기약 성분의 개수는 $\nu$가 이 가운데 하나이면 $1$이고 아니면 $0$이다. [[representations-determined-by-young-subgroups|영 부분군의 불변 벡터가 표현을 정한다]]의 (1)을 $S_{n-1}$에 쓰면 $\dim_{\mathbb{C}} W^{S_\mu} = \sum_{i=1}^{k} K_{\lambda - c_i, \mu}$이다.

두 차원이 $n - 1$의 모든 분할 $\mu$에서 같으므로 같은 항목의 (2)에 의해 $V \cong W$이다. (1)의 (iii)에 의해 $r^{*}V \cong r^{*}W$이고, $r^{*}V = (S^\lambda, \rho_\lambda|_H)$이며 $r^{*}W = \bigoplus_{i=1}^{k} r^{*}S^{\lambda - c_i}$이다. (2)에 의해 오른쪽의 표현은 기약이고 어느 둘도 동형이 아니므로, 기약 성분의 개수에 관한 마지막 말은 기약 성분의 개수의 (1), (2)에서 나온다.

**(4)의 증명.** 동형인 표현의 지표는 같고 직합의 지표는 지표의 합이다(표현의 지표의 (3), (4)). $r^{*}S^{\lambda - c}$의 지표는 (1)의 (i)에 의해 $\chi^{\lambda - c} \circ r$이다.

**(5)의 증명.** (3)의 오른쪽은 어느 둘도 동형이 아닌 기약 표현 $k$개의 직합이므로, 지표로 하는 기약 판정의 (1)에 의해 그 지표와 자신의 내적은 $k$이다. 같은 항목의 (3)에 의해 제한이 기약인 것은 정확히 $k = 1$일 때이다. 영 그림과 켤레 분할의 (4)에 의해 떼어 낼 수 있는 칸은 $\lambda_i > \lambda_{i+1}$인 행 $1 \le i \le \ell(\lambda)$마다 하나씩 있다. $i = \ell(\lambda)$에서는 $\lambda_i > 0 = \lambda_{i+1}$이므로 늘 있다. 따라서 $k = 1$인 것은 정확히 $1 \le i < \ell(\lambda)$인 모든 $i$에서 $\lambda_i = \lambda_{i+1}$일 때이다.

**(6)의 증명.** $H_m$의 원소는 $m$보다 큰 수를 모두 고정하므로 $\{1, \dots, m\}$을 자신으로 보낸다. 두 원소의 곱과 한 원소의 역원도 그러하므로 $H_m$은 부분군이고, (2)에서와 같은 까닭으로 $r_m$은 준동형이다. $\pi \in S_m$을 $m$보다 큰 수에서 항등함수로 늘린 치환이 $r_m(\sigma) = \pi$인 하나뿐인 $\sigma \in H_m$이므로 $r_m$은 전단사이다.

모든 $\sigma \in H_m$에서
$$
\chi^\lambda(\sigma) = \sum_{\mu \vdash m} N(\lambda, \mu)\,\chi^\mu(r_m(\sigma))
$$
임을 $n - m$에 대한 귀납으로 증명한다. 오른쪽은 $m$의 분할 $\mu$ 전체에 걸친 합이다. $n - m = 1$이면 $H_m = H$이고 $N(\lambda, \mu)$는 $\mu = \lambda - c$인 칸 $c$가 있으면 $1$, 없으면 $0$이므로 이것은 (4)이다. $n - m \ge 2$이고 $\sigma \in H_m$이라 하자. $\sigma \in H$이고, $r(\sigma)$는 $m < x \le n - 1$인 $x$를 고정하며, $r(\sigma)$를 $\{1, \dots, m\}$으로 제한한 것은 $r_m(\sigma)$이다. (4)를 쓰고 $n - 1$과 그 분할 $\lambda - c$에 귀납 가정을 쓰면
$$
\begin{aligned}
&\chi^\lambda(\sigma) = \sum_{c} \chi^{\lambda - c}(r(\sigma)) \\
&= \sum_{\mu \vdash m} \Bigl(\sum_{c} N(\lambda - c, \mu)\Bigr) \chi^\mu(r_m(\sigma))
\end{aligned}
$$
이다. $\lambda$에서 $\mu$로 가는 열을 둘째 항 $\lambda^{(n-1)} = \lambda - c$에 따라 나누면 $\sum_c N(\lambda - c, \mu) = N(\lambda, \mu)$이다.

$S_m$의 표현 $V' = (S^\lambda, \rho_\lambda|_{H_m} \circ r_m^{-1})$의 지표는 위의 등식에 의해 $\sum_{\mu \vdash m} N(\lambda, \mu)\chi^\mu$이다. 대칭군의 기약 표현의 분류의 (6)에 의해 $V'$에서 $S^\mu$의 기약 성분의 개수는 $N(\lambda, \mu)$이고, $r_m^{*}V' = (S^\lambda, \rho_\lambda|_{H_m})$이므로 (1)의 (iii)에서 첫 결론이 나온다. $m = 1$이면 $m$의 분할은 $(1)$ 하나이고 $\chi^{(1)}$의 값은 $1$이다. 위의 등식을 항등원에 쓰면 [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $f^\lambda = N(\lambda, (1))$이다.
:::

## 예시와 반례

:::example[$S^{(3, 2)}$를 $S_4$ 쪽으로 제한하기]
$\lambda = (3, 2)$에서 떼어 낼 수 있는 칸은 첫째 행의 끝 $(1, 3)$과 둘째 행의 끝 $(2, 2)$입니다. 떼면 $(2, 2)$와 $(3, 1)$이 남으므로 제한은 $r^{*}S^{(2, 2)} \oplus r^{*}S^{(3, 1)}$과 동형이고, 차원은 $5 = 2 + 3$으로 맞습니다.

(4)로 지표의 값도 구할 수 있습니다. $S^{(2, 2)}$와 $S^{(3, 1)}$의 지표는 호환 $(1\ 2)$에서 $0$과 $1$, 길이 $4$인 순환치환 $(1\ 2\ 3\ 4)$에서 $0$과 $-1$입니다. 따라서 $S_5$에서 $\chi^{(3, 2)}((1\ 2)) = 1$이고 $\chi^{(3, 2)}((1\ 2\ 3\ 4)) = -1$입니다. 다만 $(1\ 2\ 3\ 4\ 5)$처럼 움직이지 않는 수가 하나도 없는 치환의 값은 이 방법으로 얻지 못합니다.
:::

:::example[직사각형 $(2, 2)$와 작은 경우 $n = 2$]
$(2, 2)$에서 떼어 낼 수 있는 칸은 $(2, 2)$ 하나뿐이고 남는 모양은 $(2, 1)$입니다. 그래서 $S_4$의 $2$차원 표현 $S^{(2, 2)}$는 $4$를 고정하는 치환 여섯 개로 줄여도 더 나뉘지 않습니다.

$n = 2$이면 $H = \{e\}$이고 $S_1$의 분할은 $(1)$ 하나입니다. $(2)$와 $(1, 1)$은 둘 다 칸 하나를 떼어 $(1)$이 되고, $1$차원 표현 $S^{(2)}$와 $S^{(1^2)}$의 제한은 모두 자명한 표현입니다. 동형이 아닌 두 표현의 제한이 동형이 되는 예이기도 합니다.
:::

:::counterexample[$S^{(2, 1)}$을 두 번 제한하면 같은 성분이 겹친다]
한 번 제한할 때에는 같은 성분이 두 번 나오지 않지만, 두 번 제한하면 나올 수 있습니다. $n = 3$, $m = 1$, $\lambda = (2, 1)$이면 $\lambda$에서 $(1)$로 가는 길은 $(2, 1), (2), (1)$과 $(2, 1), (1, 1), (1)$의 둘입니다. 그래서 $N(\lambda, (1)) = 2$이고, $H_1 = \{e\}$로 제한한 $S^{(2, 1)}$은 자명한 표현 둘의 직합입니다.
:::

## 확인 질문

:::check[$S^{(3, 2, 1)}$을 제한하면 무엇이 나오고 차원은 어떻게 맞는가?]
세 행의 끝을 모두 뗄 수 있습니다. 남는 모양은 $(2, 2, 1)$, $(3, 1, 1)$, $(3, 2)$이고, 차원은 $5 + 6 + 5 = 16$입니다. 그러므로 $f^{(3, 2, 1)} = 16$입니다.
:::

:::check[$S^{(3, 1)}$을 $S_2$ 쪽으로 두 번 제한하면 $S^{(2)}$와 $S^{(1^2)}$에 해당하는 성분이 몇 개씩 나오는가?]
$(3, 1)$에서 $(2)$로 가는 길은 $(3, 1), (3), (2)$와 $(3, 1), (2, 1), (2)$의 둘이고, $(1^2)$으로 가는 길은 $(3, 1), (2, 1), (1^2)$ 하나입니다. 따라서 $2$개와 $1$개이고, 차원은 $2 + 1 = 3$입니다. 지표로 보면 $H_2$의 원소 $(1\ 2)$에서 $2 \cdot 1 + 1 \cdot (-1) = 1$이고, 이것은 $\chi^{(3, 1)}((1\ 2))$의 값과 같습니다.
:::
