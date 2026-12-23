---
title: 유한체의 곱셈의 대각합
title_en: Trace of Multiplication in a Finite Field
aliases: [유한체의 대각합 형식, 유한체의 대각합 사상, trace form of a finite field, field trace of a finite field, nondegeneracy of the trace]
kind: lemma
field: field-theory
msc: ["11T30", "12E20"]
level: undergrad
summary: "유한체 E 의 원소가 q 개인 부분체 F 위에서 α 를 곱하는 선형사상의 대각합은 α, α 의 q제곱, 그 q제곱, … 을 차수만큼 더한 것이다. 이 대각합은 모든 α 에서 0 일 수는 없으므로, 영이 아닌 x 마다 xy 를 곱하는 사상의 대각합이 영이 아닌 y 가 있다."
requires: [order-of-a-finite-field, extension-field, subfield, simple-algebraic-extension, algebraic-element-and-minimal-polynomial, finite-multiplicative-subgroup-is-cyclic, galois-group-of-finite-field, frobenius-map, automorphism-group-of-extension, isomorphism-extension-to-simple-extension, multiplication-on-a-simple-extension, trace-of-linear-map-over-a-field, trace-over-a-field, matrix-in-bases-over-a-field, basis-over-a-field, factor-theorem-for-polynomials, evaluation-homomorphism, finite-sums-in-a-ring, integers-modulo-n, characteristic-of-a-ring, vector-space-over-a-field, linear-maps-over-a-field, modules-vector-spaces-and-abelian-groups, ideal, power-in-a-group]
proof: full
sources:
  - ref: stacks-project-fields
    loc: "Trace and norm 절, Definition 0BIK fields.tex:2513–2521, Lemma 0BIL fields.tex:2527–2535 와 증명 :2537–2583"
    checked: original
    note: "Lemma 0BIL 은 유한 확대에서 분리 확대인 것, 대각합이 영사상이 아닌 것, 대각합의 쌍이 비퇴화인 것이 서로 같다고 진술한다. 출처는 대수적 폐포에서의 근과 거듭제곱의 합에 관한 보조정리로 영사상이 아님을 보인다. 이 항목은 유한체에서만 진술하고, 근이 q제곱으로 옮겨지는 것과 다항식의 근의 개수를 쓴다. (2)에서 (3)을 얻는 방법은 출처의 증명 첫 문단과 같다. 증명의 :2545–2552 는 한 원소의 p제곱을 붙인 확대에서 대각합이 언제나 0 임을 보이는 것으로, 반례 '$p$제곱이 아닌 원소가 있는 표수 $p$의 체'와 같은 확대이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한체, 원소의 개수, 소체는 [[order-of-a-finite-field|유한체의 원소 개수]]의 것이고, 부분체는 [[subfield|부분체]], 차수 $[E : F]$와 확대체를 벡터공간으로 보는 법은 [[extension-field|확대체]]의 것이다. 곱셈 사상 $\operatorname{mul}_{\alpha}$는 [[multiplication-on-a-simple-extension|단순 확대의 곱셈 사상과 근]], 선형사상의 대각합 $\operatorname{tr} T$는 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 정수배 $m \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이고, $\mathbb{Z}_p$는 [[integers-modulo-n|법 n의 정수]]이다.

(1)–(3)에서 $E$는 유한체이고 $F$는 $E$의 부분체이며 $q = |F|$, $k = [E : F]$이다. $\alpha \in E$의 곱셈 사상 $\operatorname{mul}_{\alpha} : E \to E$는 $F$-선형사상이고, $\operatorname{tr} \operatorname{mul}_{\alpha}$는 $F$의 원소이다.

1. (대각합의 식) 모든 $\alpha \in E$에서
   $$
   \operatorname{tr} \operatorname{mul}_{\alpha} = \sum_{j=0}^{k-1} \alpha^{q^j}
   $$
   이다.
2. (영사상이 아니다) $\operatorname{tr} \operatorname{mul}_{\beta} \ne 0$인 $\beta \in E$가 있다. 따라서 $\alpha$에서의 값이 $\operatorname{tr} \operatorname{mul}_{\alpha}$인 함수 $E \to F$는 전사인 $F$-선형사상이다.
3. (비퇴화) $x \in E$이고 $x \ne 0$이면 $\operatorname{tr} \operatorname{mul}_{xy} \ne 0$인 $y \in E$가 있다.
4. ($\mathbb{Z}_p$ 위의 대각합) $p$가 소수이고 $B$가 단위원 $1$을 갖는 가환환이며 $B$에서 $p \cdot 1 = 0$이라 하자.
   - (i) 모든 정수 $m$과 모든 $b \in B$에서 $[m]b = m \cdot b$인 스칼라배 $\mathbb{Z}_p \times B \to B$가 정확히 하나 있고, 이것으로 $B$는 $\mathbb{Z}_p$ 위의 벡터공간이다. 앞으로 이런 환은 이 구조로 $\mathbb{Z}_p$ 위의 벡터공간으로 본다. $B$의 아이디얼은 모두 부분공간이고, $u \in B$를 곱하는 사상, 곧 $b$에서의 값이 $ub$인 함수 $B \to B$는 $\mathbb{Z}_p$-선형사상이다.
   - (ii) $B$가 유한체이고 $x \in B$, $x \ne 0$이면, $xy$를 곱하는 사상 $B \to B$의 $\mathbb{Z}_p$ 위의 대각합이 $0$이 아닌 $y \in B$가 있다.
:::

:::english
Finite fields, prime fields, degrees of extensions, the multiplication map $\operatorname{mul}_{\alpha}$, the trace of a linear map, and integer multiples $m \cdot a$ are as in the corresponding entries, and $\mathbb{Z}_p$ is the ring of integers modulo $p$.

In (1)–(3), $E$ is a finite field, $F$ is a subfield of $E$, $q = |F|$ and $k = [E : F]$. For $\alpha \in E$ the multiplication map $\operatorname{mul}_{\alpha} : E \to E$ is $F$-linear, and $\operatorname{tr} \operatorname{mul}_{\alpha}$ is an element of $F$.

1. (Formula for the trace) For every $\alpha \in E$,
   $$
   \operatorname{tr} \operatorname{mul}_{\alpha} = \sum_{j=0}^{k-1} \alpha^{q^j}.
   $$
2. (Not identically zero) There is $\beta \in E$ with $\operatorname{tr} \operatorname{mul}_{\beta} \ne 0$. Hence the function $E \to F$ with value $\operatorname{tr} \operatorname{mul}_{\alpha}$ at $\alpha$ is a surjective $F$-linear map.
3. (Nondegeneracy) If $x \in E$ and $x \ne 0$, then there is $y \in E$ with $\operatorname{tr} \operatorname{mul}_{xy} \ne 0$.
4. (Traces over $\mathbb{Z}_p$) Let $p$ be a prime number and let $B$ be a commutative ring with identity $1$ in which $p \cdot 1 = 0$.
   - (i) There is exactly one scalar multiplication $\mathbb{Z}_p \times B \to B$ with $[m]b = m \cdot b$ for all integers $m$ and all $b \in B$, and it makes $B$ a vector space over $\mathbb{Z}_p$. Such a ring is always regarded as a vector space over $\mathbb{Z}_p$ in this way. Every ideal of $B$ is a subspace, and for $u \in B$ the multiplication by $u$, that is, the function $B \to B$ with value $ub$ at $b$, is $\mathbb{Z}_p$-linear.
   - (ii) If $B$ is a finite field and $x \in B$, $x \ne 0$, then there is $y \in B$ such that the trace over $\mathbb{Z}_p$ of the multiplication by $xy$ is not $0$.
:::

## 직관

$\mathbb{C}$를 $\mathbb{R}$ 위의 2차원 공간으로 보고 $a + bi$를 곱하는 사상의 대각합을 셈하면 $2a$, 곧 $a + bi$와 그 켤레의 합이 나옵니다. 유한체에서도 같은 일이 일어납니다. 켤레의 구실을 하는 것은 $q$제곱입니다. $F$의 원소는 $q$제곱해도 그대로이고 $E$의 원소는 $q$제곱할 때마다 자리를 옮겨 $k$번 만에 제자리로 돌아옵니다. 그렇게 도는 동안 지나는 값을 모두 더한 것이 대각합입니다.

이 합이 언제나 $0$이면 곤란합니다. 이 항목은 그런 일이 없다고 말합니다. 까닭은 단순합니다. $\alpha + \alpha^q + \cdots$는 $\alpha$의 다항식이고 그 차수가 $E$의 원소의 개수보다 작으므로, $E$의 원소가 모두 근이 될 수는 없습니다.

표수가 $0$인 체에서는 $1$을 곱하는 사상의 대각합이 차수 $k$이므로 이런 걱정이 없습니다. 유한체에서는 $k$가 표수로 나누어떨어지면 $1$의 대각합이 $0$이어서, $0$이 아닌 값을 주는 원소를 따로 찾아야 합니다.

## 증명

:::idea
$E = F(\gamma)$인 $\gamma$를 잡으면 $\gamma$의 최소다항식의 근은 $\gamma, \gamma^q, \gamma^{q^2}, \dots$이고, 대각합은 근으로 보낸 값의 합이다. (2)는 다항식의 근의 개수로 보인다.
:::

:::hint
$X + X^q + \cdots + X^{q^{k-1}}$의 차수와 $|E| = q^k$을 비교한다.
:::

:::proof
**(1)** [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군]]의 (4)에 의해 $E^{\times} = \langle \gamma \rangle$인 $\gamma$가 있고, 그 항목의 (5)에 의해 $F$를 포함하고 $\gamma$를 원소로 갖는 $E$의 부분체는 $E$뿐이므로 $E = F(\gamma)$이다. $\gamma$의 $F$ 위의 최소다항식을 $h$라 하면 [[simple-algebraic-extension|단순 대수적 확대]]에 의해 $\deg h = k$이다.

$0 \le j \le k - 1$이라 하자. [[galois-group-of-finite-field|유한체의 갈루아 군]]의 (2)에 의해 $E$의 $\operatorname{Fr}_{q^j}$는 $\operatorname{Aut}(E/F)$의 원소이다. 곧 $F$의 원소를 그대로 두는 환 동형사상이고, $\gamma$를 $\gamma^{q^j}$로 보낸다. $h$의 계수는 $F$의 원소이므로 $h(\gamma^{q^j}) = \operatorname{Fr}_{q^j}(h(\gamma)) = 0$이다. 또 $\gamma^{q^i} = \gamma^{q^j}$이면 $\operatorname{Fr}_{q^i}$와 $\operatorname{Fr}_{q^j}$는 $F$와 $\gamma$에서 같으므로 $F(\gamma) = E$에서 같고, $\operatorname{Fr}_q$의 위수가 $k$이므로 $i = j$이다. 그러므로 $\gamma, \gamma^q, \dots, \gamma^{q^{k-1}}$은 $h$의 서로 다른 근 $k$개이다.

단순 확대의 곱셈 사상과 근의 설정에서 $L = E$로 두고, $\varphi : F \to E$를 포함 함수, $r_1, \dots, r_k$를 $\gamma, \gamma^q, \dots, \gamma^{q^{k-1}}$으로 둔다. $F$의 원소를 그대로 두고 $\gamma$를 $\gamma^{q^j}$로 보내는 환 준동형은 하나뿐이므로 그것은 $\operatorname{Fr}_{q^j}$이다. 그 항목의 (3)에 의해
$$
\begin{aligned}
\operatorname{tr} \operatorname{mul}_{\alpha} &= \sum_{j=0}^{k-1} \operatorname{Fr}_{q^j}(\alpha) \\
&= \sum_{j=0}^{k-1} \alpha^{q^j}
\end{aligned}
$$
이다.

**(2)** $E[X]$의 원소 $t = \sum_{j=0}^{k-1} X^{q^j}$을 생각하자. $q \ge 2$이므로 지수 $q^0, q^1, \dots, q^{k-1}$은 서로 다르고, $t \ne 0$이며 $\deg t = q^{k-1}$이다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $E$ 안의 $t$의 근은 많아야 $q^{k-1}$개이고, $q^{k-1} < q^k = |E|$이므로 $t(\beta) \ne 0$인 $\beta \in E$가 있다. (1)에 의해 $\operatorname{tr} \operatorname{mul}_{\beta} = t(\beta) \ne 0$이다.

단순 확대의 곱셈 사상과 근의 (1)의 (iii)에 의해 $\alpha$를 $\operatorname{tr} \operatorname{mul}_{\alpha}$로 보내는 함수는 $F$-선형사상이다. $c \in F$이면 $c' = c\,(\operatorname{tr} \operatorname{mul}_{\beta})^{-1} \in F$에 대하여 $\operatorname{tr} \operatorname{mul}_{c'\beta} = c$이므로 이 함수는 전사이다.

**(3)** (2)의 $\beta$에 대하여 $y = x^{-1}\beta$로 두면 $xy = \beta$이다.

**(4)** (i) 모든 $b \in B$에서 $p \cdot b = (p \cdot 1)b = 0$이므로, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (3)의 (ii)에 의해 그런 스칼라배가 정확히 하나 있고 $B$는 $\mathbb{Z}_p$-가군이다. $\mathbb{Z}_p$는 체이므로 그 항목의 (1)에 의해 $B$는 $\mathbb{Z}_p$ 위의 벡터공간이다. 아이디얼 $J$와 $b \in J$에 대하여 $m \cdot b = (m \cdot 1)b \in J$이므로 $J$는 부분공간이다. $u(b + b') = ub + ub'$이고 $u(m \cdot b) = m \cdot (ub)$이므로 $u$를 곱하는 사상은 $\mathbb{Z}_p$-선형사상이다.

(ii) $B = E$가 유한체이면 $p \cdot 1 = 0$이므로 $E$의 표수는 $p$이다. $F$를 $E$의 소체로 두고, 유한체의 원소 개수의 (2)의 환 준동형 $\eta : \mathbb{Z}_p \to E$, $\eta([m]) = m \cdot 1$을 $\mathbb{Z}_p$에서 $F$로의 환 동형사상으로 보자. $c \in \mathbb{Z}_p$와 $b \in E$에 대하여 스칼라배 $cb$는 $E$에서의 곱 $\eta(c)b$이다. 따라서 $E$의 $F$ 위의 기저 $b_1, \dots, b_k$는 $\mathbb{Z}_p$ 위의 기저이기도 하다. 원소 $z \in E$를 곱하는 사상의 이 기저에 관한 $\mathbb{Z}_p$ 위의 행렬을 $M$이라 하면, $F$ 위의 행렬은 성분을 $\eta$로 옮긴 $\eta(M)$이다. [[trace-over-a-field|체 위의 대각합]]의 (5)에 의해
$$
\eta(\operatorname{tr} M) = \operatorname{tr} \eta(M) = \operatorname{tr} \operatorname{mul}_z
$$
이다. (3)에 의해 $z = xy$에서 오른쪽이 $0$이 아닌 $y$가 있고, 그때 $\operatorname{tr} M \ne 0$이다.
:::

## 예시와 반례

:::example[원소가 4개인 체]
$E$가 원소가 $4$개인 체이고 $F = \{0, 1\}$이면 $q = 2$, $k = 2$이고 대각합은 $\alpha + \alpha^2$입니다. $0$과 $1$에서는 $0$입니다. $E$의 다른 두 원소 $\omega$, $\omega + 1$은 $X^2 + X + 1$의 근이므로 대각합이 $1$입니다. 특히 단위원의 대각합이 $0$이어서, $x = 1$일 때 (3)의 $y$로 $1$을 쓸 수 없고 $\omega$를 써야 합니다.
:::

:::example[부분체가 전체인 경우]
$F = E$이면 $k = 1$이고 (1)의 합은 $\alpha$ 하나입니다. $\alpha$를 곱하는 사상은 1차원 공간의 $\alpha$배이므로 대각합이 $\alpha$인 것과 맞습니다. 원소가 $p$개인 체를 그 소체 위에서 볼 때가 이 경우입니다.
:::

:::counterexample[체가 아닌 환에서는 비퇴화가 깨질 수 있다]
$B = \mathbb{Z}_2[X]/X^2\mathbb{Z}_2[X]$는 $\mathbb{Z}_2$ 위의 2차원 공간이고 기저는 $1$과 $\varepsilon = X + X^2\mathbb{Z}_2[X]$입니다. $\varepsilon^2 = 0$입니다. $a + b\varepsilon$($a, b \in \mathbb{Z}_2$)을 곱하는 사상의 행렬은 $\begin{pmatrix} a & 0 \\ b & a \end{pmatrix}$이므로 대각합은 $2a = 0$입니다. 모든 원소의 대각합이 $0$이어서 (2)와 (3)의 결론이 모두 거짓입니다.
:::

:::counterexample[$p$제곱이 아닌 원소가 있는 표수 $p$의 체]
유한체가 아니면 (2)가 거짓일 수 있습니다. $F$가 표수 $p$인 체이고 $c \in F$가 $F$의 원소의 $p$제곱이 아니며, $L = F(\gamma)$, $\gamma^p = c$, $[L : F] = p$라 합시다. $\mathbb{Z}_p[T]$의 분수체를 $F$로, $T$를 $c$로 잡으면 이런 $L$이 있습니다. 기저 $1, \gamma, \dots, \gamma^{p-1}$에 관한 $\operatorname{mul}_{\gamma^i}$($1 \le i \le p - 1$)의 행렬은 대각성분이 모두 $0$이고, $\operatorname{tr} \operatorname{mul}_1 = p \cdot 1 = 0$입니다. 그러므로 $L$의 모든 원소의 대각합이 $0$입니다. 유한체에서는 모든 원소가 $p$제곱이어서([[frobenius-map|프로베니우스 사상]]의 (3)) 이런 $c$가 없습니다.
:::

## 확인 질문

:::check[$|F| = 3$, $k = 3$일 때 $1$의 대각합은 무엇이고, 그것이 (2)와 어긋나지 않는 까닭은 무엇인가?]
$1 + 1^3 + 1^9 = 3 \cdot 1 = 0$입니다. (2)는 $0$이 아닌 값을 주는 원소가 있다는 말이지 $1$이 그런 원소라는 말이 아닙니다. 이 경우 $\alpha + \alpha^3 + \alpha^9$의 근은 많아야 $9$개이고 $E$의 원소는 $27$개입니다.
:::

:::check[대각합이 $0$인 $E$의 원소는 몇 개인가?]
$q^{k-1}$개입니다. (2)에 의해 대각합은 $F$로 가는 전사 선형사상이므로 덧셈군의 준동형으로 보면 $F$의 원소마다 그 값을 갖는 $E$의 원소의 개수가 같습니다. $|E| = q^k$를 $|F| = q$로 나누면 $q^{k-1}$입니다. (2)의 증명에 나온 다항식의 근은 정확히 이것들입니다.
:::
