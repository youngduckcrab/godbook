---
title: 이차형식을 다른 체로 옮기기
title_en: Base Change of Quadratic Forms
aliases: [이차형식의 계수를 옮기기, 이차형식의 확대체로의 확장, base change, extension of scalars of a quadratic form]
kind: theorem
field: linear-algebra
msc: ["11E04", "11E08", "15A63"]
level: undergrad
summary: 체 F 에서 체 K 로 가는 환 준동형으로 계수를 옮기면 Fⁿ 위의 이차형식에서 Kⁿ 위의 이차형식을 얻는다. 값과 비퇴화성과 행렬식이 그대로 옮겨지고, 동치인 두 이차형식은 동치인 두 이차형식으로 옮겨진다. 유리수 계수의 이차형식을 실수체와 p진수체로 옮길 때 쓴다.
proof: full
requires: [field, characteristic-of-a-ring, ring-homomorphism, matrix-over-a-ring, matrix-product-over-a-ring, finite-sums-in-a-ring, determinant-over-a-commutative-ring, invertible-matrix-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, rational-numbers-field, square-root-exists, sqrt2-is-irrational, prime-number, p-adic-numbers]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.1소절 Quadratic Spaces, Remark 1.4 의 b), p.2; 1.1.2소절 Quadratic Modules, Remark 1.15 의 c), p.5"
    checked: original
    note: "출처는 F 의 확대체 E 에 대하여 텐서곱으로 넓힌 공간 위의 이차형식을 말한다. 넓힌 이차형식의 Gram 행렬이 처음의 것과 같다고 적는 것이 이 항목의 정의에 해당한다. Remark 1.15 의 c)는 같은 것을 아무 R-대수에서 말하고, 행렬의 성분마다 옮긴다고 적는다. 이 항목은 Fⁿ 위에서 행렬의 성분을 옮기는 것으로 정하고, F 가 K 의 부분집합이 아니어도 되게 환 준동형으로 적는다."
  - ref: clark-euclidean-adc-forms
    loc: "2.3절 ADC-forms, Example 2.6, p.10"
    checked: original
    note: "출처는 체 k 위에서 등방인 이차형식을 k-대수로 넓히면 모든 원소를 값으로 갖는다고 적는다. 넓혀도 등방이라는 (1)의 마지막 문장과 가까운 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $K$는 체이며, $\varphi : F \to K$는 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이다. $n$은 자연수이다. $x \in F^n$과 행렬 $A$를 성분마다 옮긴 $\varphi(x)$와 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 것이고, 이차형식, $b_q$, $q_A$, $cq$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

$\varphi$는 단사이고 $K$의 표수는 $F$의 표수와 같다. 특히 $K$의 표수도 $2$가 아니다.

**옮긴 이차형식.** $q$가 $F^n$ 위의 이차형식이고 표준기저에 관한 $q$의 대칭행렬이 $A$라 하자. $\varphi(A)$는 $K$ 위의 대칭행렬이다. $K^n$ 위의 이차형식
$$
q_K = q_{\varphi(A)}
$$
를 **$q$를 $K$로 옮긴 이차형식**이라 한다. $q_K$는 $\varphi$에 따라 정해지므로 이 기호를 쓸 때는 어떤 $\varphi$를 쓰는지 밝힌다.

다음이 성립한다. $q$와 $r$은 $F^n$ 위의 이차형식이다.

1. (값) 모든 $x, y \in F^n$에서 $q_K(\varphi(x)) = \varphi(q(x))$이고 $b_{q_K}(\varphi(x), \varphi(y)) = \varphi(b_q(x, y))$이다. $x \ne 0$인 것은 정확히 $\varphi(x) \ne 0$일 때이다. 따라서 $q(x) = 0$이고 $x \ne 0$인 $x \in F^n$이 있으면, $q_K(z) = 0$이고 $z \ne 0$인 $z \in K^n$이 있다.
2. (비퇴화성과 행렬식) $\det \varphi(A) = \varphi(\det A)$이다. $q_K$가 비퇴화인 것은 정확히 $q$가 비퇴화일 때이다.
3. (대각형과 스칼라배) $a_1, \dots, a_n, c \in F$이고 $q = \mathsf{q}[a_1, \dots, a_n]$이면 $q_K = \mathsf{q}[\varphi(a_1), \dots, \varphi(a_n)]$이다. 모든 $q$에서 $(cq)_K = \varphi(c)\,q_K$이다.
4. (동치) $q$와 $r$이 ($F$ 위에서) 동치이면 $q_K$와 $r_K$는 ($K$ 위에서) 동치이다. 따라서 $q$가 $\mathsf{q}[a_1, \dots, a_n]$과 동치이면 $q_K$는 $\mathsf{q}[\varphi(a_1), \dots, \varphi(a_n)]$과 동치이다.
5. (유리수의 이차형식) $q$가 $\mathbb{Q}^n$ 위의 이차형식이라 하자.
   - (i) $\varphi$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$에서 $\mathbb{R}$로의 포함 함수일 때 $q_K$를 $q_{\mathbb{R}}$로 쓴다. $q_{\mathbb{R}}$의 대칭행렬은 $A$를 실행렬로 본 것이고, $x \in \mathbb{Q}^n$이면 $q_{\mathbb{R}}(x) = q(x)$이다.
   - (ii) $p$가 [[prime-number|소수]]이고 $\varphi$가 [[p-adic-numbers|p진수체]]의 (5)의 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$일 때 $q_K$를 $q_{\mathbb{Q}_p}$로 쓴다. $\mathbb{Q}_p$의 원소가 올 자리에 유리수 $r$를 쓰면 $j_p(r)$를 뜻한다는 그 항목의 약속에 따라, $\mathsf{q}[a_1, \dots, a_n]$을 $\mathbb{Q}_p$로 옮긴 것도 $\mathsf{q}[a_1, \dots, a_n]$으로 쓰고 어느 체 위에서 보는지를 말로 밝힌다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, let $K$ be a field, and let $\varphi : F \to K$ be a ring homomorphism with $\varphi(1) = 1$. Let $n$ be a natural number.

The map $\varphi$ is injective and the characteristic of $K$ equals that of $F$. In particular the characteristic of $K$ is not $2$ either.

**Base change.** Let $q$ be a quadratic form on $F^n$ and let $A$ be the symmetric matrix of $q$ with respect to the standard basis. Then $\varphi(A)$ is a symmetric matrix over $K$. The quadratic form
$$
q_K = q_{\varphi(A)}
$$
on $K^n$ is called the **base change of $q$ to $K$**. Since $q_K$ depends on $\varphi$, we state which $\varphi$ is used whenever we use this symbol.

The following hold. Here $q$ and $r$ are quadratic forms on $F^n$.

1. (Values) For all $x, y \in F^n$ we have $q_K(\varphi(x)) = \varphi(q(x))$ and $b_{q_K}(\varphi(x), \varphi(y)) = \varphi(b_q(x, y))$. We have $x \ne 0$ if and only if $\varphi(x) \ne 0$. Hence if there is $x \in F^n$ with $q(x) = 0$ and $x \ne 0$, then there is $z \in K^n$ with $q_K(z) = 0$ and $z \ne 0$.
2. (Nondegeneracy and determinant) $\det \varphi(A) = \varphi(\det A)$. The form $q_K$ is nondegenerate if and only if $q$ is nondegenerate.
3. (Diagonal forms and scalar multiples) If $a_1, \dots, a_n, c \in F$ and $q = \mathsf{q}[a_1, \dots, a_n]$, then $q_K = \mathsf{q}[\varphi(a_1), \dots, \varphi(a_n)]$. For every $q$ we have $(cq)_K = \varphi(c)\,q_K$.
4. (Equivalence) If $q$ and $r$ are equivalent (over $F$), then $q_K$ and $r_K$ are equivalent (over $K$). Hence if $q$ is equivalent to $\mathsf{q}[a_1, \dots, a_n]$, then $q_K$ is equivalent to $\mathsf{q}[\varphi(a_1), \dots, \varphi(a_n)]$.
5. (Rational quadratic forms) Let $q$ be a quadratic form on $\mathbb{Q}^n$.
   - (i) When $\varphi$ is the inclusion of the field of rational numbers $\mathbb{Q}$ into $\mathbb{R}$, we write $q_{\mathbb{R}}$ for $q_K$. The symmetric matrix of $q_{\mathbb{R}}$ is $A$ regarded as a real matrix, and $q_{\mathbb{R}}(x) = q(x)$ for $x \in \mathbb{Q}^n$.
   - (ii) When $p$ is a prime and $\varphi$ is the ring homomorphism $j_p : \mathbb{Q} \to \mathbb{Q}_p$ of (5) of the entry on $p$-adic numbers, we write $q_{\mathbb{Q}_p}$ for $q_K$. By the convention of that entry that a rational number $r$ written where an element of $\mathbb{Q}_p$ is expected means $j_p(r)$, the base change of $\mathsf{q}[a_1, \dots, a_n]$ to $\mathbb{Q}_p$ is also written $\mathsf{q}[a_1, \dots, a_n]$, and we say in words over which field it is considered.
:::

## 직관

$x_1^2 + x_2^2 - 3x_3^2$이라는 식은 유리수에서도, 실수에서도, $p$진수에서도 읽을 수 있습니다. 식은 그대로 두고 변수가 움직이는 범위만 넓히는 것이 이 항목의 옮기기입니다. $F$가 $K$ 안에 들어 있지 않고 $\varphi$로 옮겨지기만 할 때에는 계수도 $\varphi$로 옮겨 적습니다.

범위를 넓히면 풀 수 있던 방정식은 여전히 풀립니다. (1)이 그 말입니다. 거꾸로 넓은 체에서 풀리지 않으면 원래 체에서도 풀리지 않습니다. 실수에서 $x_1^2 + x_2^2 + x_3^2 = 0$의 해가 $0$뿐이므로 유리수에서도 그렇습니다. 이런 방향의 논법은 넓은 체의 계산이 더 쉬울 때 쓸모가 있습니다.

동치도 한 방향으로만 옮겨집니다. 넓은 체에는 변수를 바꾸는 행렬이 더 있을 수 있으므로, 원래 동치가 아니던 두 이차형식이 동치가 될 수 있습니다.

## 증명

:::idea
모든 진술은 행렬 $A$의 성분을 $\varphi$로 옮기면 합과 곱의 식이 그대로 옮겨진다는 데서 나온다. 역행렬도 옮겨지므로 동치가 보존된다.
:::

:::hint
$A' = S^T A S$의 양변을 성분마다 $\varphi$로 옮기면 어떤 등식이 되는가? $\varphi(S)$는 왜 가역인가?
:::

:::proof
**단사와 표수.** $a \in F$이고 $a \ne 0$이면 $\varphi(a)\varphi(a^{-1}) = \varphi(1) = 1 \ne 0$이므로 $\varphi(a) \ne 0$이다. 따라서 핵은 $\{0\}$이고 [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\varphi$는 단사이다. 표수는 [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)에 의해 같다. $a_{j,k} = a_{k,j}$이면 $\varphi(a_{j,k}) = \varphi(a_{k,j})$이므로 $\varphi(A)$는 대칭행렬이다.

**(1)** [[quadratic-form-over-a-field|체 위의 이차형식]]의 (4)의 (ii)와 (5)의 (i)에 의해 $b_q(x, y) = \sum_{j=1}^{n} \sum_{k=1}^{n} a_{j,k}\, x_j y_k$이다. $\varphi$는 합과 곱을 보존하므로([[finite-sums-in-a-ring|환의 유한 합]]의 (7))
$$
\begin{aligned}
&\varphi(b_q(x, y)) \\
&= \sum_{j=1}^{n} \sum_{k=1}^{n} \varphi(a_{j,k})\, \varphi(x_j) \varphi(y_k)
\end{aligned}
$$
이고, 오른쪽은 $b_{q_K}(\varphi(x), \varphi(y))$이다. $y = x$로 두면 첫째 식이다. $\varphi(0) = 0$이고 $\varphi$는 단사이므로 $\varphi(x) = 0$인 것은 정확히 $x = 0$일 때이다. 마지막 문장은 $z = \varphi(x)$로 두면 된다.

**(2)** $\det \varphi(A) = \varphi(\det A)$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)이다. $\varphi$가 단사이므로 이것이 $0$인 것은 정확히 $\det A = 0$일 때이고, [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (1)의 (i)을 두 체에 쓴다.

**(3)** [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)의 (i)에 의해 $A = \operatorname{diag}(a_1, \dots, a_n)$이고 $\varphi(0) = 0$이므로 $\varphi(A) = \operatorname{diag}(\varphi(a_1), \dots, \varphi(a_n))$이다. $cq$의 대칭행렬은 $cA$이고 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (ii)에 의해 $\varphi(cA) = \varphi(c)\varphi(A)$이다.

**(4)** $A$와 $B$가 $q$와 $r$의 대칭행렬이라 하자. [[equivalent-quadratic-forms|이차형식의 동치]]의 (5)의 (i)에 의해 $B = S^T A S$인 가역행렬 $S \in M_{n \times n}(F)$가 있다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)에 의해 $\varphi(B) = \varphi(S)^T \varphi(A) \varphi(S)$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (6)에 의해 $\varphi(S)$는 가역이므로 다시 이차형식의 동치의 (5)의 (i)에 의해 $q_K$와 $r_K$는 동치이다. 둘째 문장은 (3)과 합친 것이다.

**(5)** 유리수체의 (1)에 의해 $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 포함 함수는 $1$을 $1$로 보내는 환 준동형이고, $x \in \mathbb{Q}^n$이면 $\varphi(x) = x$이다. $\mathbb{Q}$의 표수는 $0$이다. $j_p(1) = 1$이므로 (ii)의 $j_p$도 이 항목의 $\varphi$이고, 대각형의 표기는 (3)에 의해 약속과 맞는다.
:::

## 예시와 반례

:::example[유리수의 문제를 실수에서 보기]
$q = \mathsf{q}[1, 2, 5]$를 $\mathbb{Q}^3$ 위에서 봅시다. $q_{\mathbb{R}}$는 $0$이 아닌 벡터에서 값이 양수이므로 (1)에 의해 $q(x) = 0$인 $x \in \mathbb{Q}^3$은 $0$뿐입니다.
:::

:::example[행렬식을 $\mathbb{Q}_3$에서 읽기]
$q$가 $\mathbb{Q}^2$ 위의 $x_1^2 + 6x_1x_2 + 4x_2^2$이면 $q$는 $\mathsf{q}[1, -5]$와 동치입니다. (4)에 의해 $q_{\mathbb{Q}_3}$은 $\mathbb{Q}_3$ 위에서 $\mathsf{q}[1, -5]$와 동치이고 행렬식은 $j_3(-5)$입니다. 이 원소는 $0$이 아니므로 $q_{\mathbb{Q}_3}$은 비퇴화입니다.
:::

:::counterexample[실수로 옮기면 동치가 되는 두 이차형식]
$\mathbb{Q}^1$ 위의 $\mathsf{q}[1]$과 $\mathsf{q}[2]$는 동치가 아닙니다. 동치라면 이차형식의 대각화의 (4)의 (iii)에 의해 $2 = s^2$인 유리수 $s$가 있어야 하는데 [[sqrt2-is-irrational|그런 유리수는 없습니다]]. 그러나 $\mathbb{R}$로 옮기면 $2 = (\sqrt{2})^2$([[square-root-exists|제곱근의 존재]])이므로 동치입니다. (4)의 역은 성립하지 않습니다.
:::

:::counterexample[실수에서만 $0$이 되는 이차형식]
$q = \mathsf{q}[1, -2]$에서 $q_{\mathbb{R}}(\sqrt{2}, 1) = 0$입니다. 그러나 $x_1^2 = 2x_2^2$이고 $(x_1, x_2) \ne (0, 0)$인 유리수가 있으면 $x_2 \ne 0$이고 $(x_1/x_2)^2 = 2$가 되므로, $q(x) = 0$인 $x \in \mathbb{Q}^2$은 $0$뿐입니다. (1)의 마지막 문장의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$F$가 $K$의 부분체이고 $\varphi$가 포함 함수이면 $q_K$를 $F^n$으로 제한한 것은 무엇인가?]
$q$입니다. $x \in F^n$이면 $\varphi(x) = x$이므로 (1)에 의해 $q_K(x) = q(x)$입니다. 이때 $F^n$은 $K^n$의 $K$ 위의 부분공간이 아닐 수 있으므로, 이 제한은 부분공간으로의 제한과 다릅니다.
:::

:::check[$q$가 퇴화하면 $K$를 크게 잡아 $q_K$를 비퇴화로 만들 수 있는가?]
없습니다. (2)에 의해 $q_K$의 행렬식은 $\varphi(0) = 0$입니다.
:::
