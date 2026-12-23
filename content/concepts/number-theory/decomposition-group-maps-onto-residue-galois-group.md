---
title: 분해군에서 잔류체의 자기동형군으로 가는 준동형
title_en: The Decomposition Group Maps onto the Automorphism Group of the Residue Field
aliases: [분해군과 잔류체, 관성군의 위수는 분기 지수이다, order of the inertia group, reduction map of the decomposition group]
kind: theorem
field: number-theory
msc: ["11R32", "11S15"]
level: undergrad
summary: "분해군의 원소는 잔류체의 자기동형을 정하고, 잔류체의 자기동형은 모두 이렇게 나온다. 그 핵이 관성군이고 위수는 분기 지수이므로, 분기하지 않는 소수에서 분해군은 순환군이다."
requires: [galois-number-field, galois-group-permutes-primes, decomposition-group, norm-and-trace-in-a-number-field, primes-above-a-rational-prime, ring-of-integers-of-a-number-field, factorization-into-prime-ideals, algebraic-integer, splitting-fields-in-complex-numbers, automorphism-group-of-extension, galois-group-of-finite-field, frobenius-map, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, homomorphism-through-a-quotient-ring, chinese-remainder-theorem-for-rings, evaluation-homomorphism, product-over-a-finite-set-in-a-commutative-ring, group-homomorphism, first-isomorphism-theorem, lagrange-theorem, cyclic-subgroup, quadratic-field, conjugation-on-quadratic-field, splitting-of-primes, ramified-primes-and-discriminant]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.3.1소절 Galois groups of finite fields, pp.105–106; 9.3.2소절 The Exact Sequence, Theorem 9.3.5 와 Corollary 9.3.7 p.106, Proposition 9.3.8 p.107"
    checked: original
    note: "9.3.1소절이 (2)이고, Theorem 9.3.5 가 (3)의 전사, Corollary 9.3.7 이 (4)의 관성군의 위수, Proposition 9.3.8 이 (1)의 핵이다. 출처는 전사를 보일 때 분해군의 고정체 위의 상대 확대로 옮겨 최소다항식을 줄인다. 이 항목은 다른 소 아이디얼에 모두 속하는 원소를 잡아 유리수체 위에서 바로 한다."
  - ref: chen-napkin
    loc: "Ramification theory 장, (Optional) Decomposition and inertia groups 절, alg-NT/ramification.tex:320–361; 같은 장의 문제 479–488행"
    checked: original
    note: "328–338행의 정리가 (3)과 (4)이고, 348–357행이 (2)와 (5)의 순환군이다. 증명은 'The proof is not hard, but a bit lengthy' 라며 적지 않는다. 479–488행의 문제는 2의 세제곱근을 포함하는 차수 6인 갈루아 확대에서 관성으로 남는 소수가 없음을 묻고, 힌트가 (7)의 논법이다. 확인 질문 '2의 세제곱근을 모두 붙인 체에서, 소수가 생성하는 아이디얼이 소 아이디얼일 수 있는가?' 가 이 문제이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/RamificationInertia/Galois.lean: card_inertia_eq_ramificationIdxIn :357, isUnramifiedAt_iff_inertia_eq_bot :368, card_stabilizer_eq :376"
    checked: original
    note: "차례로 (4)의 관성군의 위수, (5)의 동치, 분해군의 위수를 더 일반적인 환에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
갈루아 수체와 갈루아 군은 [[galois-number-field|갈루아 수체]], $p$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]], 분해군 $\mathsf{D}_P$와 관성군 $\mathsf{I}_P$는 [[decomposition-group|분해군과 관성군]]의 것이다. 잔류체, 분기 지수 $e_P$, 잔류 차수 $f_P$는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]], 유한체의 프로베니우스 사상 $\operatorname{Fr}_p$는 [[frobenius-map|프로베니우스 사상]], $\operatorname{Aut}$는 [[automorphism-group-of-extension|확대의 자기동형군]], 순환군은 [[cyclic-subgroup|순환 부분군]]의 것이다.

$K$는 차수가 $n$인 갈루아 수체이고 $G$는 그 갈루아 군이며, $p$는 소수이고 $P$는 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이다. 잔류체 $\mathcal{O}_K/P$를 $k_P$로 쓴다.

1. (잔류체로 옮기기) $\sigma \in \mathsf{D}_P$이면, 모든 $x \in \mathcal{O}_K$에서 $x + P$를 $\sigma(x) + P$로 보내는 함수 $k_P \to k_P$가 정확히 하나 있고 그것은 $k_P$의 자기동형이다. 이것을 $\rho_P(\sigma)$로 쓴다. $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$는 [[group-homomorphism|군 준동형]]이고 $\operatorname{Ker} \rho_P = \mathsf{I}_P$이다.
2. (잔류체의 자기동형군) $\operatorname{Aut}(k_P)$는 $k_P$의 프로베니우스 사상 $\operatorname{Fr}_p$가 생성하는 순환군이고 위수는 $f_P$이다.
3. (전사) $\rho_P(\sigma) = \operatorname{Fr}_p$인 $\sigma \in \mathsf{D}_P$가 있다. 따라서 $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$는 전사이다.
4. (관성군의 위수) $|\mathsf{I}_P| = e_P$이고 $\mathsf{D}_P/\mathsf{I}_P \cong \operatorname{Aut}(k_P)$이다.
5. (분기하지 않을 때) $p$가 $K$에서 분기하는 것은 정확히 $\mathsf{I}_P \ne \{i_K\}$일 때이다. $p$가 $K$에서 분기하지 않으면 $\rho_P$는 군의 동형사상이고 $\mathsf{D}_P$는 위수가 $f_P$인 순환군이다.
6. (근의 차로 판정하기) $h \in \mathbb{Z}[X]$가 차수가 $1$ 이상인 모닉 다항식이고 $R$이 $h^{\iota}$의 $\mathbb{C}$ 안의 근 전체의 집합이며 $K = \iota(\mathbb{Q})(R)$이라 하자. 그러면 $R \subseteq \mathcal{O}_K$이다. 서로 다른 모든 $\alpha, \beta \in R$에서 $\alpha - \beta \notin P$이면 $\mathsf{I}_P = \{i_K\}$이고 $p$는 $K$에서 분기하지 않는다.
7. ($p$가 소 아이디얼을 생성할 때) $\iota(p)\mathcal{O}_K$가 소 아이디얼이면 $G$는 순환군이다.
8. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, $\sigma_d$가 [[conjugation-on-quadratic-field|이차 수체의 켤레]]일 때 $p$가 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 말로
   - (i) 갈라지면 $\mathsf{D}_P = \mathsf{I}_P = \{i_K\}$이다.
   - (ii) 분기하면 $\mathsf{D}_P = \mathsf{I}_P = \{i_K, \sigma_d\}$이다.
   - (iii) 관성이면 $\mathsf{D}_P = \{i_K, \sigma_d\}$이고 $\mathsf{I}_P = \{i_K\}$이다.
:::

:::english
Galois number fields and Galois groups, prime ideals above $p$, the decomposition group $\mathsf{D}_P$, the inertia group $\mathsf{I}_P$, residue fields, the ramification index $e_P$, the residue degree $f_P$, the Frobenius map $\operatorname{Fr}_p$ of a finite field, $\operatorname{Aut}$, and cyclic groups are as in the corresponding entries.

$K$ is a Galois number field of degree $n$ with Galois group $G$, $p$ is a prime number, and $P$ is a prime ideal of $\mathcal{O}_K$ above $p$. The residue field $\mathcal{O}_K/P$ is written $k_P$.

1. (Passing to the residue field) If $\sigma \in \mathsf{D}_P$, there is exactly one function $k_P \to k_P$ sending $x + P$ to $\sigma(x) + P$ for every $x \in \mathcal{O}_K$, and it is an automorphism of $k_P$. It is written $\rho_P(\sigma)$. The function $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$ is a group homomorphism and $\operatorname{Ker} \rho_P = \mathsf{I}_P$.
2. (The automorphism group of the residue field) $\operatorname{Aut}(k_P)$ is a cyclic group of order $f_P$ generated by the Frobenius map $\operatorname{Fr}_p$ of $k_P$.
3. (Surjectivity) There is $\sigma \in \mathsf{D}_P$ with $\rho_P(\sigma) = \operatorname{Fr}_p$. Hence $\rho_P : \mathsf{D}_P \to \operatorname{Aut}(k_P)$ is surjective.
4. (Order of the inertia group) $|\mathsf{I}_P| = e_P$ and $\mathsf{D}_P/\mathsf{I}_P \cong \operatorname{Aut}(k_P)$.
5. (The unramified case) $p$ ramifies in $K$ exactly when $\mathsf{I}_P \ne \{i_K\}$. If $p$ does not ramify in $K$, then $\rho_P$ is a group isomorphism and $\mathsf{D}_P$ is a cyclic group of order $f_P$.
6. (A test with differences of roots) Let $h \in \mathbb{Z}[X]$ be a monic polynomial of degree at least $1$, let $R$ be the set of all roots of $h^{\iota}$ in $\mathbb{C}$, and suppose $K = \iota(\mathbb{Q})(R)$. Then $R \subseteq \mathcal{O}_K$. If $\alpha - \beta \notin P$ for all distinct $\alpha, \beta \in R$, then $\mathsf{I}_P = \{i_K\}$ and $p$ does not ramify in $K$.
7. (When $p$ generates a prime ideal) If $\iota(p)\mathcal{O}_K$ is a prime ideal, then $G$ is a cyclic group.
8. (Quadratic fields) Let $d$ be a squarefree integer other than $1$, let $K = \iota(\mathbb{Q})(\sqrt{d})$, and let $\sigma_d$ be the conjugation on $K$.
   - (i) If $p$ splits in $\mathcal{O}_d$, then $\mathsf{D}_P = \mathsf{I}_P = \{i_K\}$.
   - (ii) If $p$ ramifies in $\mathcal{O}_d$, then $\mathsf{D}_P = \mathsf{I}_P = \{i_K, \sigma_d\}$.
   - (iii) If $p$ is inert in $\mathcal{O}_d$, then $\mathsf{D}_P = \{i_K, \sigma_d\}$ and $\mathsf{I}_P = \{i_K\}$.
:::

## 직관

분해군의 원소는 $P$를 제자리에 두므로 $P$를 법으로 한 계산을 망가뜨리지 않습니다. 그래서 수체의 자기동형이 유한체 $k_P$의 자기동형으로 내려옵니다. 유한체의 자기동형은 이미 다 알고 있습니다. $p$제곱하는 함수와 그것을 되풀이한 것뿐입니다.

놀라운 것은 거꾸로도 된다는 것입니다. 수체에서 $p$제곱은 덧셈을 지키지 않으므로 자기동형이 아니지만, $P$를 법으로 보면 $p$제곱과 똑같이 움직이는 진짜 자기동형이 $G$ 안에 있습니다. 증명은 근을 옮기는 것으로 합니다. $k_P$의 원소를 모두 거듭제곱으로 만들어 내는 $\bar{a}$를 잡고 그것을 대표하는 정수환의 원소 $a$를 잡습니다. $\sigma(a)$들을 모두 근으로 갖는 다항식은 계수가 정수이므로, 법 $P$로 옮기면 $\bar{a}$가 근일 때 $\bar{a}^p$도 근입니다. 따라서 $\bar{a}^p$은 어떤 $\sigma(a)$의 류입니다.

남는 문제는 그 $\sigma$가 분해군에 드는가입니다. 그래서 $a$를 잡을 때 $P$에서 옮겨 갈 수 있는 다른 소 아이디얼에는 모두 속하게 해 둡니다. $\sigma$가 $P$를 딴 곳으로 보내는 원소였다면 $\sigma(a)$의 류는 $0$이 되어 버립니다.

위수를 세면 $ef$개 가운데 $f$개만 잔류체에서 구별되므로, 잔류체에서 보이지 않는 원소는 $e$개입니다. 분기 지수는 관성군의 크기로 읽을 수 있습니다.

## 증명

:::idea
(1)과 (2)는 준비입니다. (3)이 핵심이고, 생성원을 대표하는 원소를 중국인의 나머지 정리로 골라 정수 계수 다항식의 근을 옮깁니다. 나머지는 위수를 세어 얻습니다.
:::

:::hint
(3)에서 $a$는 $a + P$가 $k_P^{\times}$의 생성원이고, $P$와 다른 모든 $\sigma(P)$에 속하도록 잡습니다.
:::

:::hint
(6)에서 $\sigma \in \mathsf{I}_P$이고 $\alpha \in R$이면 $\sigma(\alpha)$도 $R$의 원소이고 $\sigma(\alpha) - \alpha \in P$입니다.
:::

:::proof
**(1)** $\sigma$를 [[ring-of-integers-of-a-number-field|수체의 정수환]] $\mathcal{O}_K$로 제한한 것은 $\sigma(\mathcal{O}_K) = \mathcal{O}_K$이므로 $1$을 $1$로 보내는 환 준동형 $\mathcal{O}_K \to \mathcal{O}_K$이고, $\sigma(P) = P$이다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (4)에 의해 그런 함수가 정확히 하나 있고 환 준동형이다. $\sigma, \tau \in \mathsf{D}_P$이면 $\rho_P(\sigma)$와 $\rho_P(\tau)$의 합성은 $x + P$를 $\sigma(\tau(x)) + P$로 보내므로 $\rho_P(\sigma\tau) = \rho_P(\sigma)\rho_P(\tau)$이다. $\rho_P(i_K)$는 항등함수이므로 $\rho_P(\sigma)$는 역함수 $\rho_P(\sigma^{-1})$을 갖고, $k_P$의 자기동형이다. $\rho_P(\sigma)$가 항등함수인 것은 모든 $x \in \mathcal{O}_K$에서 $\sigma(x) - x \in P$인 것과 같다.

**(2)** $k_P$는 표수가 $p$인 유한체이고 소체 $\mathbb{P}_{k_P}$ 위의 차수가 $f_P$이다. 확대의 자기동형군의 (2)에 의해 $\operatorname{Aut}(k_P) = \operatorname{Aut}(k_P/\mathbb{P}_{k_P})$이고, [[order-of-a-finite-field|유한체의 원소 개수]]의 (2)에 의해 $|\mathbb{P}_{k_P}| = p$이므로 [[galois-group-of-finite-field|유한체의 갈루아 군]]의 (2)에 의해 결론을 얻는다.

**(3)** [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)에 의해 $k_P^{\times}$는 순환군이다. 그 생성원 $\bar{a}$를 잡고 $\bar{a} = a_0 + P$인 $a_0 \in \mathcal{O}_K$를 잡는다. $\{\sigma(P) : \sigma \in G\}$에서 $P$를 뺀 유한집합의 원소를 $P_1, \dots, P_m$으로 겹치지 않게 늘어놓는다($m = 0$일 수 있다). $P, P_1, \dots, P_m$은 서로 다른 $\{0\}$이 아닌 소 아이디얼이므로 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (5)에 의해 쌍마다 서로소이고, [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 $a - a_0 \in P$이고 모든 $j$에서 $a \in P_j$인 $a \in \mathcal{O}_K$가 있다. $a + P = \bar{a}$이다.

$\mathcal{O}_K[X]$의 원소 $v = \prod_{\sigma \in G} (X - \sigma(a))$를 생각하자. 갈루아 수체의 (3)의 (i)에 의해 $G$의 원소는 $K$의 매장 전체이므로 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (6)의 (ii)에 의해 $v$의 계수는 모두 $\iota(\mathbb{Z})$에 속한다. $x$를 $x + P$로 보내는 환 준동형을 $\pi : \mathcal{O}_K \to k_P$라 하면 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (10)의 (ii)에 의해
$$
v^{\pi} = \prod_{\sigma \in G} \bigl(X - (\sigma(a) + P)\bigr)
$$
이다. 정수 $c$에서 $\pi(\iota(c)) = c \cdot 1$이고, 프로베니우스 사상의 (1)에 의해 $\operatorname{Fr}_p(c \cdot 1) = c \cdot 1$이다. 따라서 $v^{\pi}$의 계수를 $\operatorname{Fr}_p$로 옮겨도 $v^{\pi}$이다.

$\sigma = i_K$인 인수 때문에 $v^{\pi}(\bar{a}) = 0$이다. 이 등식에 환 준동형 $\operatorname{Fr}_p$를 쓰면 [[evaluation-homomorphism|대입 준동형]]의 (5)에 의해 $v^{\pi}(\bar{a}^p) = 0$이다. $k_P$는 체이므로 인수 가운데 하나가 $0$이고, 곧
$$
\sigma(a) + P = \bar{a}^p
$$
인 $\sigma \in G$가 있다. $\bar{a} \ne 0$이므로 $\bar{a}^p \ne 0$이고 $\sigma(a) \notin P$, 곧 $a \notin \sigma^{-1}(P)$이다. $a$는 $P$와 다른 모든 $P_j$에 속하므로 $\sigma^{-1}(P) = P$이다. 따라서 $\sigma(P) = P$이고 $\sigma \in \mathsf{D}_P$이다.

$\rho_P(\sigma)(\bar{a}) = \sigma(a) + P = \operatorname{Fr}_p(\bar{a})$이다. $k_P$의 원소는 $0$이거나 $\bar{a}$의 거듭제곱이므로 두 환 준동형 $\rho_P(\sigma)$와 $\operatorname{Fr}_p$는 $k_P$ 전체에서 같다. (2)에 의해 $\operatorname{Fr}_p$가 $\operatorname{Aut}(k_P)$를 생성하고 $\rho_P$의 상은 부분군이므로 $\rho_P$는 전사이다.

**(4)** (1)과 (3)에 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)을 쓰면 $\mathsf{D}_P/\mathsf{I}_P \cong \operatorname{Aut}(k_P)$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)과 이 항목의 (2)에 의해 $|\mathsf{D}_P| = |\mathsf{I}_P|\,f_P$이고, 분해군과 관성군의 (2)에 의해 $|\mathsf{D}_P| = e_P f_P$이므로 $|\mathsf{I}_P| = e_P$이다.

**(5)** 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (5)의 (ii)에 의해 $p$가 분기하는 것은 $e_P \ge 2$인 것이고, (4)에 의해 $|\mathsf{I}_P| \ge 2$인 것과 같다. 분기하지 않으면 $\operatorname{Ker} \rho_P = \{i_K\}$이므로 $\rho_P$는 단사이고, (3)에 의해 동형사상이다. (2)에 의해 $\mathsf{D}_P$는 위수가 $f_P$인 순환군이다.

**(6)** $R$의 원소는 모닉인 정수 계수 다항식의 근이므로 [[algebraic-integer|대수적 정수]]이고 $K$에 속한다. 따라서 $R \subseteq \mathcal{O}_K$이다. $\sigma \in \mathsf{I}_P$이고 $\alpha \in R$이라 하자. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (vi)에 의해 $\sigma(\alpha) \in R$이고, $\sigma(\alpha) - \alpha \in P$이므로 가정에 의해 $\sigma(\alpha) = \alpha$이다. $\iota(\mathbb{Q})$와 $R$을 포함하는 $K$의 부분체는 같은 항목의 (3)의 (ii)에 의해 $K$뿐이므로, 확대의 자기동형군의 (4)의 (ii)에 의해 $\sigma = i_K$이다. 따라서 $\mathsf{I}_P = \{i_K\}$이고 (5)에 의해 $p$는 분기하지 않는다.

**(7)** $P = \iota(p)\mathcal{O}_K$가 소 아이디얼이면 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (5)의 (iii)에 의해 $P$는 $p$ 위의 하나뿐인 소 아이디얼이고 $e_P = 1$이다. 분해군과 관성군의 (4)에 의해 $\mathsf{D}_P = G$이고, (5)에 의해 이것은 순환군이다.

**(8)** $\mathsf{D}_P$는 분해군과 관성군의 (5)이다. 갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다의 (6)에 의해 $e_P$는 차례로 $1$, $2$, $1$이므로 (4)에서 $\mathsf{I}_P$를 얻는다.
:::

## 예시와 반례

:::example[$\iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서 $5$ 위의 분해군과 관성군]
$K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$는 차수가 $4$인 갈루아 수체이고 $G$의 원소는 $\sqrt{2}$와 $\sqrt{5}$의 부호를 바꾸는지로 정해지는 넷입니다. $P$가 $5$ 위의 소 아이디얼이라 합시다.

$5$는 부분체 $\iota(\mathbb{Q})(\sqrt{5})$에서 분기하므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (5)의 (iii)에 의해 $K$에서도 분기하고 $e_P \ge 2$입니다. $m^2 - 2$가 $5$의 배수인 정수 $m$이 없으므로 $\sqrt{2}$는 $P$를 법으로 어느 정수와도 합동이 아니고 $f_P \ge 2$입니다. $e_P f_P g = 4$이므로 $e_P = f_P = 2$, $g = 1$입니다. 따라서 $\mathsf{D}_P = G$이고 $\mathsf{I}_P$는 원소가 둘입니다.

$\sigma(\sqrt{2}) = -\sqrt{2}$이면 $\sigma(\sqrt{2}) - \sqrt{2} = -2\sqrt{2}$인데, 이것이 $P$에 속하면 그 제곱 $8$도 $P$에 속해 $5 \mid 8$이 됩니다. 그러므로 $\mathsf{I}_P$는 $i_K$와, $\sqrt{2}$는 고정하고 $\sqrt{5}$의 부호를 바꾸는 원소로 이루어집니다. 여기서 $\mathsf{D}_P = G$는 순환군이 아닙니다. (5)의 뒷부분에 분기하지 않는다는 가정이 있는 까닭입니다.
:::

:::example[관성으로 남는 소수가 없는 체]
같은 $K$에서 $G$의 모든 원소는 제곱하면 $i_K$이고 $|G| = 4$이므로 $G$는 순환군이 아닙니다. (7)에 의해 $\iota(p)\mathcal{O}_K$가 소 아이디얼인 소수 $p$는 하나도 없습니다. $\mathcal{O}_K$에 속하는 $K$의 원시원 $\alpha$를 어떻게 잡아도, $p \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\alpha]]$인 어느 소수 $p$로 줄여도 그 최소다항식은 기약이 아닙니다.
:::

:::counterexample[근의 차가 $P$에 들어도 분기하지 않는 소수]
(6)은 한쪽 방향만 말합니다. $K = \iota(\mathbb{Q})(\sqrt{5})$이고 $h = X^2 - 5$이면 두 근의 차 $2\sqrt{5}$는 $2$ 위의 소 아이디얼에 속합니다. 그러나 $\Delta_K = 5$이므로 $2$는 분기하지 않습니다. $h = X^2 - X - 1$로 바꾸면 두 근의 차가 $\sqrt{5}$여서 (6)을 $p = 2$에 쓸 수 있습니다.
:::

## 확인 질문

:::check[2의 세제곱근을 모두 붙인 체에서, 소수가 생성하는 아이디얼이 소 아이디얼일 수 있는가?]
없습니다. $X^3 - 2$의 근을 모두 붙인 체 $L$은 갈루아 수체가 아닌 부분체 $\iota(\mathbb{Q})(\gamma)$($\gamma^3 = 2$)를 갖습니다. 갈루아 군이 아벨군이면 모든 부분군이 정규부분군이어서 부분체가 모두 갈루아 수체여야 하므로 $L$의 갈루아 군은 아벨군이 아니고, 따라서 순환군이 아닙니다. (7)에 의해 $\iota(p)\mathcal{O}_L$이 소 아이디얼인 소수 $p$는 없습니다.
:::

:::check[$p$가 완전히 갈라질 때 (3)은 무엇을 말하는가?]
이때 $f_P = 1$이므로 $k_P$는 원소가 $p$개이고 $\operatorname{Fr}_p$는 $k_P$의 항등함수입니다. $\mathsf{D}_P = \{i_K\}$이고 $\rho_P(i_K) = \operatorname{Fr}_p$입니다. $p = 2$이면 $k_P = \{0, 1\}$이고 증명의 생성원 $\bar{a}$는 $1$입니다.
:::
