---
title: 유리수 위의 이차형식의 분류
title_en: Classification of Rational Quadratic Forms by Invariants
aliases: [유리수 이차형식의 불변량, 유리수 위의 동치 판정, invariants of rational quadratic forms, classification of quadratic forms over Q]
kind: theorem
field: number-theory
msc: ["11E12", "15A63"]
level: undergrad
summary: 유리수 계수의 두 비퇴화 이차형식이 유리수 위에서 동치인 것은 정확히 차원, 양의 관성지수, 유리수의 제곱을 곱하는 차이를 뺀 행렬식, 모든 소수에서의 하세 불변량이 같을 때이다. 살필 소수는 2 와 계수에 나타나는 소수뿐이고, 곱 공식 때문에 소수 하나는 빼도 된다. 유리수 대칭행렬이 유리수 행렬 M 의 전치와 M 의 곱인지도 이 불변량으로 판정한다.
proof: full
requires: [prime-number, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, local-solvability, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-is-bilinear-and-nondegenerate, product-formula-and-quadratic-reciprocity, hasse-invariant, classification-over-p-adic-numbers, p-adic-quadratic-form-examples, equivalence-over-rational-numbers]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Proposition 18, p.11; Definition 19, p.12; Theorem 21, p.13; Remark 22, Definition 23, Proposition 24, p.14"
    checked: original
    note: "(1)의 진술이다. 출처는 계수(rank), 행렬식의 제곱 인수를 뺀 부분, 관성지수가 같고 모든 소수와 실수에서 Pall 불변량이 같으면 두 이차형식이 유리수 위에서 닮았다고 적고, 증명은 다른 책을 가리킨다. Definition 23 의 Hasse-Minkowski invariant 가 이 사이트의 하세 불변량이다. Proposition 24 의 증명의 계산에 따르면 소수 p 의 Pall 불변량은 이것에 (−1, −d)_p 를 곱한 것이다. Theorem 21 은 양의 정부호인 경우에 불변임을 보인다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Theorem 27, p.15"
    checked: original
    note: "(4)의 (ii)의 한 방향이다. 출처는 양의 정부호인 유리수 행렬 G 의 행렬식이 제곱이 아니거나 어떤 홀수인 소수에서 불변량이 −1 이면 G 가 유리수 행렬 M 의 전치와 M 의 곱이 아니라고 진술한다. 출처에서 행렬식이 제곱이 아니라는 조건은 discriminant 가 1 이 아니라는 말로 적혀 있다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Remark 15, p.10"
    checked: original
    note: "(2)의 (ii)와 (4)에서 소수 하나를 빼는 까닭이다. 출처는 양의 정부호인 이차형식이 2 에서 단위행렬과 다르면 어떤 홀수인 소수에서도 다르므로 홀수인 소수에서만 계산하면 된다고 적는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Theorem 7.32, p.94; Theorem 7.35 와 증명, p.95–96; Corollary 7.36 의 증명, p.96"
    checked: original
    note: "Theorem 7.32 는 각 곳의 분류이다. Theorem 7.35 는 곳마다 주어진 이차공간이 언제 하나의 이차공간에서 오는지를 판정한다. 이 존재 문제는 이 항목이 다루지 않는다. Corollary 7.36 의 증명은 2 를 뺀 모든 곳에서 이차공간이 정해지면 2 에서의 하세 불변량도 상호법칙으로 정해진다고 한다. (2)의 (ii)와 같은 발상이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Remark 6.5 a), p.75–76"
    checked: original
    note: "같은 존재 문제를 증명 없이 적은 곳이다. 조건은 행렬식이 하나의 수에서 온다는 것과, 하세 불변량이 유한 개를 빼고 1 이며 모두 곱하면 1 이라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$과 $n'$은 자연수이고, $q$와 $q'$은 $\mathbb{Q}^n$과 $\mathbb{Q}^{n'}$ 위의 [[nondegenerate-quadratic-form|비퇴화 이차형식]]이다. $d$, $d'$은 저마다 한 기저에 관한 $q$, $q'$의 대칭행렬의 행렬식이다. 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]이고, $q$와 $q'$이 $\mathbb{R}$나 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]])에서 동치라는 말은 [[equivalence-over-rational-numbers|유리수 위의 동치의 국소–대역 원리]]의 것이다. $q_{\mathbb{R}}$은 $q$를 [[base-change-of-quadratic-forms|실수체로 옮긴 이차형식]], $n_+(q_{\mathbb{R}})$은 그 [[real-quadratic-forms-up-to-equivalence|양의 관성지수]], $\mathsf{s}_p(q)$는 [[hasse-invariant|이차형식의 하세 불변량]], $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 대각형이다. 다음이 성립한다.

1. (분류) $q$와 $q'$이 $\mathbb{Q}$ 위에서 동치인 것은 정확히 다음 네 조건이 모두 성립할 때이다.
   - (가) $n = n'$이다.
   - (나) $n_+(q_{\mathbb{R}}) = n_+(q'_{\mathbb{R}})$이다.
   - (다) $d' = t^2 d$인 [[rational-numbers-field|유리수]] $t \ne 0$이 있다.
   - (라) 모든 소수 $p$에 대하여 $\mathsf{s}_p(q) = \mathsf{s}_p(q')$이다.
2. (유한 개의 소수) $\mathbb{Q}$ 위에서 $q$가 $\mathsf{q}[a_1, \dots, a_n]$과, $q'$이 $\mathsf{q}[b_1, \dots, b_{n'}]$과 동치라 하자. $2$와, $a_1, \dots, a_n$, $b_1, \dots, b_{n'}$ 가운데 $p$의 [[exponent-of-a-prime-in-a-rational-number|지수]]가 $0$이 아닌 것이 있는 소수 $p$를 모두 모은 집합을 $P$라 하자. $P$는 유한집합이다.
   - (i) $p$가 $P$에 들지 않는 소수이면 $\mathsf{s}_p(q) = \mathsf{s}_p(q') = 1$이다. 따라서 (라)는 $P$의 원소에서만 확인하면 된다.
   - (ii) (가)와 (나)가 성립하고 $p_0 \in P$라 하자. $p_0$이 아닌 모든 $p \in P$에서 $\mathsf{s}_p(q) = \mathsf{s}_p(q')$이면 (라)가 성립한다.
3. (소수 하나를 뺀 동치) $p_0$이 소수라 하자. $q$와 $q'$이 $\mathbb{R}$에서 동치이고 $p_0$이 아닌 모든 소수 $p$의 $\mathbb{Q}_p$에서 동치이면, $\mathbb{Q}$ 위에서 동치이다. 따라서 $\mathbb{Q}_{p_0}$에서도 동치이다.
4. (제곱의 합과 동치인 이차형식)
   - (i) $q$가 계수 $1$이 $n$개인 대각형 $\mathsf{q}[1, \dots, 1]$과 $\mathbb{Q}$ 위에서 동치인 것은 정확히, $n_+(q_{\mathbb{R}}) = n$이고 $d$가 유리수의 제곱이며 모든 홀수인 소수 $p$에서 $\mathsf{s}_p(q) = 1$일 때이다.
   - (ii) $A \in M_{n \times n}(\mathbb{Q})$가 대칭행렬이고 $\det A \ne 0$이라 하자. $A = M^T M$인 $M \in M_{n \times n}(\mathbb{Q})$가 있는 것은 정확히, [[quadratic-form-over-a-field|대칭행렬이 A인 이차형식]] $q_A$가 (i)의 조건을 만족할 때이다.
:::

:::english
Let $n$ and $n'$ be natural numbers, and let $q$ and $q'$ be nondegenerate quadratic forms on $\mathbb{Q}^n$ and $\mathbb{Q}^{n'}$. Let $d$ and $d'$ be the determinants of the symmetric matrices of $q$ and $q'$ with respect to some bases. Let $q_{\mathbb{R}}$ be the quadratic form obtained from $q$ by base change to $\mathbb{R}$, $n_+(q_{\mathbb{R}})$ its positive index of inertia, and $\mathsf{s}_p(q)$ the Hasse invariant. The following hold.

1. (Classification) $q$ and $q'$ are equivalent over $\mathbb{Q}$ exactly when the following four conditions all hold.
   - (a) $n = n'$.
   - (b) $n_+(q_{\mathbb{R}}) = n_+(q'_{\mathbb{R}})$.
   - (c) There is a rational number $t \ne 0$ with $d' = t^2 d$.
   - (d) $\mathsf{s}_p(q) = \mathsf{s}_p(q')$ for every prime number $p$.
2. (Finitely many primes) Let $q$ be equivalent to $\mathsf{q}[a_1, \dots, a_n]$ and $q'$ to $\mathsf{q}[b_1, \dots, b_{n'}]$ over $\mathbb{Q}$. Let $P$ be the set consisting of $2$ and all prime numbers $p$ whose exponent in one of $a_1, \dots, a_n$, $b_1, \dots, b_{n'}$ is not $0$. The set $P$ is finite.
   - (i) If $p$ is a prime number not in $P$, then $\mathsf{s}_p(q) = \mathsf{s}_p(q') = 1$. Hence (d) only has to be checked at the elements of $P$.
   - (ii) Let (a) and (b) hold and let $p_0 \in P$. If $\mathsf{s}_p(q) = \mathsf{s}_p(q')$ for all $p \in P$ other than $p_0$, then (d) holds.
3. (Equivalence with one prime omitted) Let $p_0$ be a prime number. If $q$ and $q'$ are equivalent at $\mathbb{R}$ and at $\mathbb{Q}_p$ for every prime number $p$ other than $p_0$, then they are equivalent over $\mathbb{Q}$. Hence they are also equivalent at $\mathbb{Q}_{p_0}$.
4. (Forms equivalent to a sum of squares)
   - (i) $q$ is equivalent over $\mathbb{Q}$ to the diagonal form $\mathsf{q}[1, \dots, 1]$ with $n$ coefficients $1$ exactly when $n_+(q_{\mathbb{R}}) = n$, $d$ is the square of a rational number, and $\mathsf{s}_p(q) = 1$ for every odd prime number $p$.
   - (ii) Let $A \in M_{n \times n}(\mathbb{Q})$ be a symmetric matrix with $\det A \ne 0$. There is an $M \in M_{n \times n}(\mathbb{Q})$ with $A = M^T M$ exactly when the quadratic form $q_A$ with symmetric matrix $A$ satisfies the conditions in (i).
:::

## 직관

두 이차형식이 유리수 위에서 같은 것인지를 묻는 일이 표를 비교하는 일로 바뀝니다. 두 이차형식을 대각형으로 고치고, 변수의 개수, 양수인 계수의 개수, 제곱을 곱하는 차이를 무시한 계수의 곱, 그리고 소수마다 부호 하나를 적습니다. 표가 같으면 동치이고 다르면 동치가 아닙니다. 변수를 바꾸는 행렬을 찾을 필요가 없습니다.

소수는 끝없이 많지만 표에 적을 것은 유한 개입니다. 홀수인 소수 $p$가 계수의 분자에도 분모에도 나타나지 않으면 그곳의 부호는 늘 $1$입니다. 게다가 부호들은 서로 독립이 아닙니다. 실수의 것까지 모두 곱하면 $1$이 되므로 하나는 나머지로 계산됩니다. 보통 계산이 번거로운 $2$를 뺍니다.

그러나 실수의 조건 (나)는 뺄 수 없습니다. 실수의 하세 불변량은 음수인 계수의 개수를 $4$로 나눈 나머지에 대해서만 말해 주는데, 동치이려면 그 개수 자체가 같아야 합니다.

이 항목은 주어진 두 이차형식을 비교할 뿐입니다. 거꾸로 차원, 관성지수, 행렬식, 부호들을 먼저 정했을 때 그런 이차형식이 실제로 있는지는 다른 문제이고, 여기서 다루지 않습니다.

## 증명

:::idea
(1)은 국소–대역 원리로 각 곳의 동치로 바꾸고, 실수와 $p$진수에서 이미 아는 분류를 쓴다. (2)의 (ii)는 곱 공식에서 하세 불변량 하나가 나머지로 정해진다는 것이다. (3)에서는 먼저 행렬식의 비가 유리수의 제곱임을 힐베르트 기호의 곱 공식으로 보인다.
:::

:::hint
(3)에서 $r = d'/d$라 하고, 유리수 $b \ne 0$을 아무거나 잡아 $(r, b)$의 힐베르트 기호를 $p_0$이 아닌 곳에서 계산해 보세요.
:::

:::hint
$r$이 $\mathbb{Q}_{p_0}$의 제곱이 아니라면 $(r, b)_{p_0} = -1$인 $b$가 있습니다. 그 $b$를 유리수로 잡을 수 있나요?
:::

:::proof
"불변량의 ($n$)"은 [[hasse-invariant|이차형식의 하세 불변량]], "실수 분류의 ($n$)"은 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]], “국소–대역의 (1)”은 [[equivalence-over-rational-numbers|유리수 위의 동치의 국소–대역 원리]]의 번호이다. $q_{\mathbb{R}}$와 각 $\mathbb{Q}_p$로 옮긴 $q$는 비퇴화이고, $d$를 그 체에서 읽은 것은 옮긴 이차형식의 대칭행렬의 행렬식과 제곱을 곱하는 차이만 있다([[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (2), 비퇴화 이차형식의 (3)의 (i)). $q'$에 대해서도 그렇다.

**(1)의 증명.** $q$와 $q'$이 $\mathbb{Q}$ 위에서 동치라 하자. 이차형식의 동치의 (3)의 (i)에 의해 (가), 비퇴화 이차형식의 (3)의 (i)에 의해 (다)가 성립한다. 이차형식을 다른 체로 옮기기의 (4)에 의해 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서도 동치이므로, 실수 분류의 (3)에 의해 (나), 불변량의 (3)에 의해 (라)가 성립한다.

거꾸로 네 조건이 성립한다고 하자. 실수 분류의 (4)에 의해 $n_-(q_{\mathbb{R}}) = n - n_+(q_{\mathbb{R}})$이고 $q'$에 대해서도 그러므로, (가)와 (나)에서 음의 관성지수도 같다. 실수 분류의 (3)에 의해 $q$와 $q'$은 $\mathbb{R}$에서 동치이다. $p$가 소수라 하자. (다)의 $t$를 $\mathbb{Q}_p$에서 읽으면 행렬식의 비가 $\mathbb{Q}_p$에서도 제곱이므로, (가), (라)와 [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)에 의해 $q$와 $q'$은 $\mathbb{Q}_p$에서 동치이다. 국소–대역의 (1)에 의해 $q$와 $q'$은 $\mathbb{Q}$ 위에서 동치이다.

**(2)의 증명.** $0$이 아닌 유리수에서 지수가 $0$이 아닌 소수는 분자나 분모를 나누는 소수뿐이므로 $P$는 유한집합이다. (i)은 불변량의 (5)의 (ii)이다.

(ii) (1)의 증명에서와 같이 (가)와 (나)에 의해 $n_-(q_{\mathbb{R}}) = n_-(q'_{\mathbb{R}})$이고, 불변량의 (4)에 의해 $\mathsf{s}_{\mathbb{R}}(q) = \mathsf{s}_{\mathbb{R}}(q')$이다. $P$의 원소를 $p_0, p_1, \dots, p_k$로 늘어놓자. (i)에 의해 이 열은 $\mathsf{s}_p(q) = -1$이거나 $\mathsf{s}_p(q') = -1$인 소수를 모두 항으로 갖는다. 불변량의 (5)의 (iii)을 $q$와 $q'$에 쓰면
$$
\begin{aligned}
&\mathsf{s}_{\mathbb{R}}(q)\,\mathsf{s}_{p_0}(q)\,\mathsf{s}_{p_1}(q) \cdots \mathsf{s}_{p_k}(q) = 1, \\
&\mathsf{s}_{\mathbb{R}}(q')\,\mathsf{s}_{p_0}(q')\,\mathsf{s}_{p_1}(q') \cdots \mathsf{s}_{p_k}(q') = 1
\end{aligned}
$$
이다. 가정에 의해 $\mathsf{s}_{p_0}$을 뺀 나머지 인수는 두 식에서 같으므로 $\mathsf{s}_{p_0}(q) = \mathsf{s}_{p_0}(q')$이다. $P$에 들지 않는 소수에서는 (i)에 의해 둘 다 $1$이다.

**(3)의 증명.** $\mathbb{R}$에서 동치이므로 실수 분류의 (3)에 의해 (가)와 (나)가 성립한다.

(다)를 보이자. $r = d'/d$라 하자. $K$가 $\mathbb{R}$이거나 $p_0$이 아닌 소수 $p$의 $\mathbb{Q}_p$이면 $q$와 $q'$이 $K$에서 동치이므로 비퇴화 이차형식의 (3)의 (i)에 의해 $r$은 $K$의 제곱이다. $b$가 $0$이 아닌 유리수이면 [[hilbert-symbol|힐베르트 기호]]의 (2)의 (i)에 의해 이런 모든 $K$에서 $(r, b)_K = 1$이고, [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (2)에 의해 $(r, b)_{p_0} = 1$이다. $r$이 $\mathbb{Q}_{p_0}$의 제곱이 아니라면, [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (3)의 (ii)와 (iii)에 의해 $(r, b)_{p_0} = -1$인 정수 $b \ne 0$이 있어 모순이다. 따라서 $r$은 $\mathbb{Q}_{p_0}$의 제곱이기도 하고, [[local-solvability|국소에서 풀린다는 것]]의 (2)에 의해 $r = t^2$인 유리수 $t$가 있다. $r \ne 0$이므로 $t \ne 0$이다.

(라)를 보이자. $q$와 $q'$을 대각형과 동치로 놓고(이차형식의 대각화의 (2)의 (ii)) (2)의 $P$를 잡자. $p_0$이 아닌 모든 소수 $p$에서 $q$와 $q'$이 동치이므로 불변량의 (3)에 의해 $\mathsf{s}_p(q) = \mathsf{s}_p(q')$이다. $p_0 \in P$이면 (2)의 (ii)에 의해, $p_0 \notin P$이면 (2)의 (i)에 의해 (라)가 성립한다.

(1)에 의해 $q$와 $q'$은 $\mathbb{Q}$ 위에서 동치이고, 따라서 $\mathbb{Q}_{p_0}$에서도 동치이다.

**(4)의 증명.** (i) $q' = \mathsf{q}[1, \dots, 1]$($1$이 $n$개)이라 하자. $n_+(q'_{\mathbb{R}}) = n$이고, 행렬식은 $1$이며, [[p-adic-quadratic-form-examples|p진수 위의 이차형식의 예]]의 (1)에 의해 모든 소수 $p$에서 $\mathsf{s}_p(q') = 1$이다. $q$와 $q'$이 동치이면 (1)에 의해 적힌 조건이 모두 성립한다. 거꾸로 적힌 조건이 성립하면 (가), (나), (다)가 성립한다. $q$와 동치인 대각형과 $q'$에 대하여 (2)의 $P$를 잡으면 $2 \in P$이고, $2$가 아닌 모든 $p \in P$에서 $\mathsf{s}_p(q) = 1 = \mathsf{s}_p(q')$이다. (2)의 (ii)를 $p_0 = 2$에 쓰면 (라)가 성립하고, (1)에 의해 $q$와 $q'$은 동치이다.

(ii) 표준기저에 관한 $q'$의 대칭행렬은 단위행렬 $I_n$이고 $q_A$의 대칭행렬은 $A$이다. $\det A \ne 0$이므로 $q_A$는 비퇴화이다. 이차형식의 동치의 (5)의 (i)에 의해 $q'$과 $q_A$가 동치인 것은 정확히 $A = M^T I_n M = M^T M$인 가역행렬 $M \in M_{n \times n}(\mathbb{Q})$가 있을 때이다. $A = M^T M$인 $M \in M_{n \times n}(\mathbb{Q})$는 저절로 가역이다. 이차형식의 동치의 (6)에 의해 $\det A = (\det M)^2$이므로 $\det M \ne 0$이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 그렇다. 이제 (i)을 $q_A$에 쓴다.
:::

## 예시와 반례

:::example[행렬식과 부호가 같은 [3, 5, 15]와 [1, 1, 1]]
두 이차형식은 차원이 $3$이고 계수가 모두 양수이며, 계수의 곱 $225 = 15^2$과 $1$은 모두 제곱입니다. 남은 것은 하세 불변량입니다. (4)의 (i)에 의해 홀수인 소수 $3$과 $5$만 보면 됩니다.

$\mathbb{Q}_5$에서 $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$이고 $(5, 5)_5 = 1$입니다. 쌍선형성으로
$$
\begin{aligned}
\mathsf{s}_5 &= (3, 5)_5\,(3, 15)_5\,(5, 15)_5 \\
&= (3, 5)_5\,(3, 5)_5\,(5, 3)_5 = -1
\end{aligned}
$$
입니다. 여기서 $(3, 3)_5 = 1$과 $(5, 5)_5 = 1$을 썼습니다. 두 이차형식은 동치가 아닙니다. 하세 불변량이 다른 소수가 하나뿐일 수는 없으므로 다른 소수에서도 달라야 하는데, 그 소수는 $2$입니다. $\mathsf{s}_3 = 1$이고 $\mathsf{s}_2 = -1$입니다.
:::

:::example[계수가 분수인 [1/2, 2/3, 3]]
$\mathsf{q}\left[\frac{1}{2}, \frac{2}{3}, 3\right]$의 계수의 곱은 $1$입니다. 계수에 제곱을 곱해 $\mathsf{q}[2, 6, 3]$으로 고칠 수 있습니다($\frac{1}{2} \cdot 2^2 = 2$, $\frac{2}{3} \cdot 3^2 = 6$). 홀수인 소수는 $3$뿐이고
$$
\begin{aligned}
\mathsf{s}_3 &= (2, 6)_3\,(2, 3)_3\,(6, 3)_3 \\
&= (2, 3)_3\,(3, 3)_3 \\
&= (-1)(-1) = 1
\end{aligned}
$$
입니다. (4)의 (i)에 의해 $\mathsf{q}[1, 1, 1]$과 동치입니다.
:::

:::counterexample[두 소수를 빼면: [1, 6]과 [2, 3]]
(3)에서 소수를 둘 빼면 거짓입니다. p진수 위의 이차형식의 예의 (2)에 의해 $\mathsf{q}[1, 6]$과 $\mathsf{q}[2, 3]$은 $\mathbb{R}$와, $2$도 $3$도 아닌 모든 소수의 $\mathbb{Q}_p$에서 동치입니다. 그러나 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 동치가 아니고 $\mathbb{Q}$ 위에서도 동치가 아닙니다.
:::

:::counterexample[실수를 빼면: [1, 1, 1, 1]과 [−1, −1, −1, −1]]
(3)에서 뺄 수 있는 것은 소수이고 $\mathbb{R}$는 뺄 수 없습니다. 이 두 이차형식은 모든 소수에서 하세 불변량이 $1$이고 행렬식이 $1$이므로 모든 $\mathbb{Q}_p$에서 동치입니다. 실수의 하세 불변량도 둘 다 $1$입니다. 그러나 양의 관성지수가 $4$와 $0$이라 동치가 아닙니다. 하세 불변량의 곱 공식만으로는 이 차이가 보이지 않습니다.
:::

## 확인 질문

:::check[변수가 하나일 때 (1)은 무엇을 말합니까?]
$\mathsf{q}[a]$와 $\mathsf{q}[a']$이 동치인 것은 $a'/a$가 유리수의 제곱일 때입니다. 한 변수의 하세 불변량은 늘 $1$이므로 (라)는 저절로 성립하고, (다)가 성립하면 $a$와 $a'$의 부호가 같아 (나)도 성립합니다.
:::

:::check[$q$와 $q'$이 비퇴화이고 $n = n'$이며 (나)가 성립한다고 합시다. (다)를 확인하려면 어떤 소수를 보아야 합니까?]
(나)에서 음의 관성지수도 같으므로 $d'/d$는 양수입니다. 그래서 $d'/d$가 유리수의 제곱인 것은 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (ii)에 의해 모든 소수의 지수가 짝수일 때이고, 지수가 $0$이 아닐 수 있는 소수는 유한 개입니다. $d$와 $d'$이 (2)의 계수의 곱이면 $P$의 원소만 보면 됩니다.
:::
