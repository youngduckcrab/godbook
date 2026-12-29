---
title: n 큐비트의 아다마르 변환
title_en: The Hadamard transform on n qubits
aliases: [아다마르 변환, 월시-아다마르 변환, 월시–아다마르 변환, Hadamard transform, Walsh-Hadamard transform]
kind: proposition
field: quantum-theory
msc: ["81P68", "43A25", "94B05"]
level: undergrad
summary: "n 큐비트마다 아다마르 작용소를 쓰는 유니터리 사상을 계산합니다. 성분은 2^{−n/2}·(−1)^{x·y} 이고, 부분공간의 원소를 고르게 더한 상태벡터를 쌍대 부호의 원소를 고르게 더한 상태벡터로 보냅니다. 부분공간을 옮기는 것과 부호를 곱하는 것이 서로 바뀝니다."
requires: [quantum-register, quantum-state-vector, pauli-and-hadamard-operators, joint-register, bell-basis, complex-self-adjoint-map, unitary-map, finite-integral-domain-is-a-field, vector-space-over-a-field, standard-bilinear-form-on-fn, linear-code, dual-code, sum-over-a-finite-set-in-an-abelian-group, fourier-transform-on-finite-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.3 The Deutsch–Jozsa algorithm, pp.139–140, 143–145"
    checked: original
    note: "p.140 은 아다마르 연산을 큐비트 하나에서 시작해 n 큐비트로 넓혀 기저의 원소에서의 값을 구한다. p.143 은 같은 식을 이진 점곱으로 다시 적는다. (1)과 같은 내용이다. 출처는 비트열의 번호를 오른쪽부터 0 으로 매기고, 이 항목은 왼쪽부터 1 로 매긴다. pp.144–145 는 모든 비트열에 대한 부호의 합이 0 이 되는 때를 적는다. (3)에서 부분공간이 전체인 경우이다."
  - ref: de-wolf-quantum-computing
    loc: "2.1.2절, 식 (2.1), p.14; 3.2절, p.24; 1장 연습문제 3, p.11; 3장 연습문제 4, 6, p.27"
    checked: original
    note: "식 (2.1)은 n 큐비트에 아다마르 게이트를 쓴 값을 비트의 안쪽 곱으로 적는다. (1)과 같은 내용이다. p.24 는 s 만큼 떨어진 두 기저벡터의 합을 변환하며 (4)의 (ii)와 같은 내용이다. 1장 연습문제 3 은 아다마르 연산으로 감싸면 X 가 Z 가 된다는 것으로 (5)의 한 큐비트의 경우이고, 3장 연습문제 4 는 부분공간과 직교하는 비트열만 나온다는 것으로 (4)와 이어지며, 연습문제 6 의 (a)는 부호에 든 비트열이 변환으로 되돌아오는 것으로 첫째 확인 질문과 같은 발상이다. 이 항목의 증명은 스스로 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $e_x$, 작용소와 그 성분 $T(y, x)$, $\mathsf{I}$, $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $c \in \mathbb{Z}_2$에 대한 $(-1)^c$와 $T^c$는 [[bell-basis|벨 상태벡터]]의 것이다. $\mathbb{Z}_2$는 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체이다. 벡터공간 $\mathbb{Z}_2^n$의 덧셈과 영벡터 $0$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이고, $x \cdot y = x_1y_1 + \dots + x_ny_n \in \mathbb{Z}_2$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]], 길이 $n$인 이진 선형 부호, 곧 $\mathbb{Z}_2^n$의 부분공간은 [[linear-code|선형 부호]], 그 쌍대 부호 $C^\perp$는 [[dual-code|쌍대 부호]]의 것이다.

**정의.** $n$이 자연수일 때 $\mathbb{C}^{\mathbb{Z}_2^n}$의 작용소
$$
\mathsf{H}^{\otimes n} = \mathsf{H} \otimes \cdots \otimes \mathsf{H} \qquad (n\text{개})
$$
를 **$n$ 큐비트의 아다마르 변환**(Hadamard transform on $n$ qubits)이라 한다. $\mathsf{H}^{\otimes 1} = \mathsf{H}$이다.

$C$가 $\mathbb{Z}_2^n$의 부분공간이고 $z, w \in \mathbb{Z}_2^n$일 때
$$
\varphi_C(z, w) = \tfrac{1}{\sqrt{|C|}} \sum_{x \in C} (-1)^{w \cdot x} e_{x + z}
$$
로 쓴다. $C$를 $z$만큼 옮긴 집합 $\{x + z : x \in C\}$의 원소에 $w$가 정하는 부호를 붙여 고르게 더한 것이다.

다음이 성립한다. 아래에서 $x, y, z, w, a \in \mathbb{Z}_2^n$이고 $C$는 $\mathbb{Z}_2^n$의 부분공간이다.

1. (값) $\mathsf{H}^{\otimes n}$의 $(y, x)$ 성분은 $2^{-n/2}(-1)^{x \cdot y}$이다. 곧
   $$
   \mathsf{H}^{\otimes n}e_x = \tfrac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} (-1)^{x \cdot y} e_y
   $$
   이고, 모든 $u \in \mathbb{C}^{\mathbb{Z}_2^n}$에서
   $$
   \begin{aligned}
   &(\mathsf{H}^{\otimes n}u)(y) \\
   &\quad = \tfrac{1}{\sqrt{2^n}} \sum_{x \in \mathbb{Z}_2^n} (-1)^{x \cdot y} u(x)
   \end{aligned}
   $$
   이다. 특히 $\mathsf{H}^{\otimes n}e_0 = \tfrac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} e_y$이다.
2. (유니터리) $\mathsf{H}^{\otimes n}$은 자기수반인 유니터리 사상이고 $\mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n} = \mathsf{I}$이다.
3. (부호의 합) $\sum_{x \in C} (-1)^{x \cdot y}$는 $y \in C^\perp$이면 $|C|$이고 $y \notin C^\perp$이면 $0$이다. 특히 $\sum_{x \in \mathbb{Z}_2^n} (-1)^{x \cdot y}$는 $y = 0$이면 $2^n$이고 $y \ne 0$이면 $0$이다.
4. (부분공간) $\varphi_C(z, w)$는 상태벡터이고
   $$
   \begin{aligned}
   &\mathsf{H}^{\otimes n}\varphi_C(z, w) \\
   &\quad = (-1)^{z \cdot w}\varphi_{C^\perp}(w, z)
   \end{aligned}
   $$
   이다. 특히 다음이 성립한다.
   - (i) $\mathsf{H}^{\otimes n}$은 $\tfrac{1}{\sqrt{|C|}} \sum_{x \in C} e_{x + z}$를
     $$
     \tfrac{1}{\sqrt{|C^\perp|}} \sum_{y \in C^\perp} (-1)^{z \cdot y} e_y
     $$
     로 보낸다. $z = 0$이면 부호가 모두 $1$이다.
   - (ii) $s \in \mathbb{Z}_2^n$이고 $s \ne 0$이면, $\mathsf{H}^{\otimes n}$은 $\tfrac{1}{\sqrt{2}}(e_z + e_{z+s})$를
     $$
     \tfrac{1}{\sqrt{2^{n-1}}} \sum_{y \in \mathbb{Z}_2^n,\, s \cdot y = 0} (-1)^{z \cdot y} e_y
     $$
     로 보낸다. $s \cdot y = 0$인 $y$는 $2^{n-1}$개이다.
5. (옮기기와 부호) $\mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n}$은 $e_x$를 $e_{x + a}$로, $\mathsf{Z}^{a_1} \otimes \cdots \otimes \mathsf{Z}^{a_n}$은 $e_x$를 $(-1)^{a \cdot x}e_x$로 보내고
   $$
   \begin{aligned}
   &\mathsf{H}^{\otimes n}(\mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n})\mathsf{H}^{\otimes n} \\
   &\quad = \mathsf{Z}^{a_1} \otimes \cdots \otimes \mathsf{Z}^{a_n}
   \end{aligned}
   $$
   이다. $\mathsf{X}$와 $\mathsf{Z}$를 맞바꾼 식도 성립한다.
6. (푸리에 변환과의 관계) $u \in \mathbb{C}^{\mathbb{Z}_2^n}$을 덧셈군 $\mathbb{Z}_2^n$ 위의 함수로 볼 때 $\widehat{u}$가 [[fourier-transform-on-finite-abelian-group|유한 아벨군의 푸리에 변환]]이고 $\psi_y$가 그 항목의 (7)의 지표이면, $\psi_y(x) = (-1)^{y \cdot x}$이고
   $$
   (\mathsf{H}^{\otimes n}u)(y) = \tfrac{1}{\sqrt{2^n}}\, \widehat{u}(\psi_y)
   $$
   이다.
:::

:::english
Registers, state spaces, $e_x$, operators and their entries $T(y, x)$, $\mathsf{I}$ and $\mathbb{Z}_2^n$ are as in the item on registers and state spaces; state vectors, $\mathsf{X}$, $\mathsf{Z}$, $\mathsf{H}$, $\otimes$, self-adjoint and unitary maps, and $(-1)^c$ and $T^c$ for $c \in \mathbb{Z}_2$ are as in the items of those names. $\mathbb{Z}_2$ is a field. The addition and the zero vector $0$ of the vector space $\mathbb{Z}_2^n$ are those of a vector space over a field, $x \cdot y = x_1y_1 + \dots + x_ny_n \in \mathbb{Z}_2$ is the standard bilinear form, binary linear codes of length $n$ are the subspaces of $\mathbb{Z}_2^n$, and $C^\perp$ is the dual code.

**Definition.** For a positive integer $n$ the operator
$$
\mathsf{H}^{\otimes n} = \mathsf{H} \otimes \cdots \otimes \mathsf{H} \qquad (n \text{ factors})
$$
on $\mathbb{C}^{\mathbb{Z}_2^n}$ is called the **Hadamard transform on $n$ qubits**. We have $\mathsf{H}^{\otimes 1} = \mathsf{H}$.

For a subspace $C$ of $\mathbb{Z}_2^n$ and $z, w \in \mathbb{Z}_2^n$ write
$$
\varphi_C(z, w) = \tfrac{1}{\sqrt{|C|}} \sum_{x \in C} (-1)^{w \cdot x} e_{x + z} .
$$
This is the uniform sum over the translate $\{x + z : x \in C\}$ of $C$ with the signs determined by $w$.

The following hold. Below, $x, y, z, w, a \in \mathbb{Z}_2^n$ and $C$ is a subspace of $\mathbb{Z}_2^n$.

1. (Values) The $(y, x)$ entry of $\mathsf{H}^{\otimes n}$ is $2^{-n/2}(-1)^{x \cdot y}$. That is,
   $$
   \mathsf{H}^{\otimes n}e_x = \tfrac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} (-1)^{x \cdot y} e_y
   $$
   and for all $u \in \mathbb{C}^{\mathbb{Z}_2^n}$
   $$
   \begin{aligned}
   &(\mathsf{H}^{\otimes n}u)(y) \\
   &\quad = \tfrac{1}{\sqrt{2^n}} \sum_{x \in \mathbb{Z}_2^n} (-1)^{x \cdot y} u(x) .
   \end{aligned}
   $$
   In particular $\mathsf{H}^{\otimes n}e_0 = \tfrac{1}{\sqrt{2^n}} \sum_{y \in \mathbb{Z}_2^n} e_y$.
2. (Unitarity) $\mathsf{H}^{\otimes n}$ is a self-adjoint unitary map and $\mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n} = \mathsf{I}$.
3. (Sums of signs) $\sum_{x \in C} (-1)^{x \cdot y}$ is $|C|$ if $y \in C^\perp$ and $0$ if $y \notin C^\perp$. In particular $\sum_{x \in \mathbb{Z}_2^n} (-1)^{x \cdot y}$ is $2^n$ if $y = 0$ and $0$ if $y \ne 0$.
4. (Subspaces) $\varphi_C(z, w)$ is a state vector and
   $$
   \begin{aligned}
   &\mathsf{H}^{\otimes n}\varphi_C(z, w) \\
   &\quad = (-1)^{z \cdot w}\varphi_{C^\perp}(w, z) .
   \end{aligned}
   $$
   In particular the following hold.
   - (i) $\mathsf{H}^{\otimes n}$ sends $\tfrac{1}{\sqrt{|C|}} \sum_{x \in C} e_{x + z}$ to
     $$
     \tfrac{1}{\sqrt{|C^\perp|}} \sum_{y \in C^\perp} (-1)^{z \cdot y} e_y .
     $$
     If $z = 0$, all the signs are $1$.
   - (ii) If $s \in \mathbb{Z}_2^n$ and $s \ne 0$, then $\mathsf{H}^{\otimes n}$ sends $\tfrac{1}{\sqrt{2}}(e_z + e_{z+s})$ to
     $$
     \tfrac{1}{\sqrt{2^{n-1}}} \sum_{y \in \mathbb{Z}_2^n,\, s \cdot y = 0} (-1)^{z \cdot y} e_y .
     $$
     There are $2^{n-1}$ elements $y$ with $s \cdot y = 0$.
5. (Translations and signs) $\mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n}$ sends $e_x$ to $e_{x + a}$, $\mathsf{Z}^{a_1} \otimes \cdots \otimes \mathsf{Z}^{a_n}$ sends $e_x$ to $(-1)^{a \cdot x}e_x$, and
   $$
   \begin{aligned}
   &\mathsf{H}^{\otimes n}(\mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n})\mathsf{H}^{\otimes n} \\
   &\quad = \mathsf{Z}^{a_1} \otimes \cdots \otimes \mathsf{Z}^{a_n} .
   \end{aligned}
   $$
   The formula with $\mathsf{X}$ and $\mathsf{Z}$ exchanged also holds.
6. (Relation to the Fourier transform) Regard $u \in \mathbb{C}^{\mathbb{Z}_2^n}$ as a function on the additive group $\mathbb{Z}_2^n$, let $\widehat{u}$ be its Fourier transform on a finite abelian group and let $\psi_y$ be the character in (7) of that item. Then $\psi_y(x) = (-1)^{y \cdot x}$ and
   $$
   (\mathsf{H}^{\otimes n}u)(y) = \tfrac{1}{\sqrt{2^n}}\, \widehat{u}(\psi_y) .
   $$
:::

## 직관

큐비트 하나에서 $\mathsf{H}$는 $e_0$과 $e_1$을 모두 $\tfrac{1}{\sqrt{2}}(e_0 \pm e_1)$로 보냅니다. 부호가 $-1$이 되는 것은 들어온 비트와 나가는 비트가 모두 $1$일 때뿐입니다. $n$ 큐비트마다 이렇게 하면 부호가 곱해지고, $-1$이 나오는 횟수는 $x_i = y_i = 1$인 자리의 개수입니다. 그 홀짝이 $x \cdot y$입니다.

$e_0$에서 시작하면 모든 비트열을 같은 계수로 더한 상태벡터가 됩니다. 이 상태벡터를 기준 측정으로 재면 비트열 하나가 고르게 나올 뿐입니다. 쓸모는 다시 한 번 변환할 때 생깁니다. 부호가 서로 맞는 곳에서는 더해지고 맞지 않는 곳에서는 지워집니다.

(3)이 지워지는 까닭을 말해 줍니다. $C$의 원소 가운데 $x \cdot y = 1$인 것이 하나라도 있으면, 그 원소를 더하는 것이 $C$ 안에서 부호 $1$과 $-1$을 짝지어 합이 $0$이 됩니다. 그래서 $C$의 원소를 고르게 더한 상태벡터는 변환 뒤에 $C^\perp$에서만 $0$이 아닙니다. $C$가 작으면 $C^\perp$가 큽니다. 한 점 $\{0\}$은 전체로, 전체는 한 점으로 갑니다.

$C$를 $z$만큼 옮기면 변환 뒤에는 $0$이 아닌 값을 갖는 자리는 그대로이고 바뀌는 것은 부호뿐입니다. 그래서 변환한 뒤 기준 측정으로 재는 확률에는 $z$가 나타나지 않습니다. 옮긴 양을 몰라도 $C^\perp$에 관한 정보를 얻을 수 있다는 뜻입니다.

## 증명

:::idea
(1)은 큐비트마다의 식을 곱한 것입니다. (3)은 $C$의 원소를 하나 더하는 전단사로 합을 자기 자신의 $-1$배로 만듭니다. (4)는 (1)을 대입하고 (3)으로 합을 계산하면 됩니다. 이때 $z$와 $w$가 어디로 가는지 지켜보세요.
:::

:::hint
$x, y \in \mathbb{Z}_2$일 때 $\mathsf{H}e_x$의 $y$에서의 값을 $x$와 $y$로 된 식 하나로 써 보세요. 그다음 $n$개를 곱합니다.
:::

:::hint
(4)에서 $\mathsf{H}^{\otimes n}\varphi_C(z, w)$의 $y$에서의 값은 $(-1)^{w \cdot x + (x + z) \cdot y}$을 $x \in C$에 대하여 더한 것입니다. $x$가 든 부분을 $x \cdot (y + w)$로 묶으세요.
:::

:::proof
$c, d \in \mathbb{Z}_2$이면 $(-1)^{c + d} = (-1)^c(-1)^d$이다. $x \cdot y$는 두 자리에서 덧셈을 지키고 대칭이다([[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)). $\mathbb{Z}_2^n$에서 $x + x = 0$이다.

**(1)의 증명.** $c, d \in \mathbb{Z}_2$이면 $\mathsf{H}$의 $(d, c)$ 성분은 $\tfrac{1}{\sqrt{2}}(-1)^{cd}$이다. $c = d = 1$일 때만 부호가 $-1$이기 때문이다. [[joint-register|합친 레지스터와 텐서곱]]의 $\otimes$의 정의에 의해 $\mathsf{H}^{\otimes n}$의 $(y, x)$ 성분은
$$
\begin{aligned}
&\prod_{i=1}^{n} \tfrac{1}{\sqrt{2}}(-1)^{x_iy_i} \\
&\quad = 2^{-n/2}(-1)^{x_1y_1 + \dots + x_ny_n} \\
&\quad = 2^{-n/2}(-1)^{x \cdot y}
\end{aligned}
$$
이다. 나머지 두 식은 [[quantum-register|레지스터와 상태공간]]의 (2)의 (i)이다. $x = 0$이면 $x \cdot y = 0$이므로 마지막 식을 얻는다.

**(2)의 증명.** [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)에 의해 $\mathsf{H}^* = \mathsf{H}$이고 $\mathsf{H}^2 = \mathsf{I}$이다. 합친 레지스터와 텐서곱의 (7)의 (ii)에 의해 $(\mathsf{H}^{\otimes n})^* = \mathsf{H}^{\otimes n}$이고 $\mathsf{H}^{\otimes n}\mathsf{H}^{\otimes n} = \mathsf{I}$이며, 같은 항목의 (7)의 (iv)에 의해 $\mathsf{H}^{\otimes n}$은 유니터리 사상이다.

**(3)의 증명.** $y \in C^\perp$이면 모든 $x \in C$에서 $x \cdot y = 0$이므로 합은 $|C|$이다. $y \notin C^\perp$이면 $c \cdot y = 1$인 $c \in C$가 있다. $x$에 $x + c$를 대응시키는 함수는 $C$에서 $C$로의 전단사이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해
$$
\begin{aligned}
\sum_{x \in C} (-1)^{x \cdot y} &= \sum_{x \in C} (-1)^{(x + c) \cdot y} \\
&= -\sum_{x \in C} (-1)^{x \cdot y}
\end{aligned}
$$
이고 합은 $0$이다. [[dual-code|쌍대 부호]]의 (2)의 (iii)에 의해 $(\mathbb{Z}_2^n)^\perp = \{0\}$이므로 둘째 말을 얻는다.

**(4)의 증명.** $x \in C$가 다르면 $x + z$도 다르므로 $\varphi_C(z, w)$는 서로 다른 기저의 원소 $|C|$개에 절댓값이 $|C|^{-1/2}$인 계수를 붙여 더한 것이고, 노름의 제곱은 $|C| \cdot |C|^{-1} = 1$이다. (1)에 의해 $\mathsf{H}^{\otimes n}\varphi_C(z, w)$의 $y$에서의 값은
$$
\begin{aligned}
&\tfrac{1}{\sqrt{2^n|C|}} \sum_{x \in C} (-1)^{w \cdot x + (x + z) \cdot y} \\
&\quad = \tfrac{(-1)^{z \cdot y}}{\sqrt{2^n|C|}} \sum_{x \in C} (-1)^{x \cdot (y + w)}
\end{aligned}
$$
이다. (3)에 의해 이것은 $y + w \in C^\perp$이면 $(-1)^{z \cdot y}\sqrt{|C|/2^n}$이고 아니면 $0$이다. 쌍대 부호의 (3)에 의해 $|C|\,|C^\perp| = 2^n$이므로 $\sqrt{|C|/2^n} = |C^\perp|^{-1/2}$이다. $y + w \in C^\perp$인 $y$는 $y' \in C^\perp$에 의해 $y = y' + w$로 한 번씩 나타나고 $(-1)^{z \cdot (y' + w)} = (-1)^{z \cdot w}(-1)^{z \cdot y'}$이므로
$$
\begin{aligned}
&\mathsf{H}^{\otimes n}\varphi_C(z, w) \\
&\quad = \tfrac{(-1)^{z \cdot w}}{\sqrt{|C^\perp|}} \sum_{y' \in C^\perp} (-1)^{z \cdot y'} e_{y' + w} \\
&\quad = (-1)^{z \cdot w}\varphi_{C^\perp}(w, z)
\end{aligned}
$$
이다.

(i)은 $w = 0$인 경우이다. (ii)에서 $s \ne 0$이면 [[linear-code|선형 부호]]의 (5)에 의해 $C = \{0, s\}$는 $\mathbb{Z}_2^n$의 부분공간이고 $|C| = 2$이다. $C^\perp = \{y \in \mathbb{Z}_2^n : s \cdot y = 0\}$이고 $|C^\perp| = 2^n/2 = 2^{n-1}$이므로 (i)에서 (ii)를 얻는다.

**(5)의 증명.** $c, d \in \mathbb{Z}_2$이면 $\mathsf{X}^ce_d = e_{d + c}$이고 $\mathsf{Z}^ce_d = (-1)^{cd}e_d$이다. 합친 레지스터와 텐서곱의 (7)의 (i), (ii)에 의해
$$
\begin{aligned}
&(\mathsf{X}^{a_1} \otimes \cdots \otimes \mathsf{X}^{a_n})e_x \\
&\quad = e_{x_1 + a_1} \otimes \cdots \otimes e_{x_n + a_n} \\
&\quad = e_{x + a}
\end{aligned}
$$
이고, 같은 방법으로 $(\mathsf{Z}^{a_1} \otimes \cdots \otimes \mathsf{Z}^{a_n})e_x = (-1)^{a \cdot x}e_x$이다. 파울리 작용소와 아다마르 작용소의 (3)에 의해 $\mathsf{H}\mathsf{X}\mathsf{H} = \mathsf{Z}$, $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$이고, $\mathsf{H}\mathsf{I}\mathsf{H} = \mathsf{I}$이다. 따라서 모든 $c \in \mathbb{Z}_2$에서 $\mathsf{H}\mathsf{X}^c\mathsf{H} = \mathsf{Z}^c$, $\mathsf{H}\mathsf{Z}^c\mathsf{H} = \mathsf{X}^c$이고, 합친 레지스터와 텐서곱의 (7)의 (ii)로 $n$개의 인자를 한꺼번에 곱하면 두 식을 얻는다.

**(6)의 증명.** [[fourier-transform-on-finite-abelian-group|유한 아벨군의 푸리에 변환]]의 (7)에서 $p = 2$이면 $\omega_2 = -1$이고, $y \cdot x = [k]$일 때 $\psi_y(x) = (-1)^k$이다. 이것은 $(-1)^{y \cdot x}$이고 실수이므로
$$
\begin{aligned}
\widehat{u}(\psi_y) &= \sum_{x \in \mathbb{Z}_2^n} u(x)\, \overline{\psi_y(x)} \\
&= \sum_{x \in \mathbb{Z}_2^n} (-1)^{x \cdot y} u(x)
\end{aligned}
$$
이다. (1)에 의해 오른쪽은 $\sqrt{2^n}\,(\mathsf{H}^{\otimes n}u)(y)$이다.
:::

## 예시와 반례

:::example[두 큐비트의 표]
$n = 2$이면 $\mathsf{H}^{\otimes 2}$의 $(y, x)$ 성분의 두 배는 $(-1)^{x \cdot y}$이고, 행과 열을 $00$, $01$, $10$, $11$의 차례로 적으면 다음과 같습니다.

$$
\begin{pmatrix}
1 & 1 & 1 & 1 \\
1 & -1 & 1 & -1 \\
1 & 1 & -1 & -1 \\
1 & -1 & -1 & 1
\end{pmatrix}
$$

$x = y = 11$인 오른쪽 아래 성분은 $11 \cdot 11 = 1 + 1 = 0$이므로 $1$입니다. 서로 다른 두 행을 자리마다 곱해 더하면 (3)에 의해 $0$입니다.
:::

:::example[부분공간의 양 끝]
$C = \{0\}$이면 $\varphi_C(z, 0) = e_z$이고 $C^\perp = \mathbb{Z}_2^n$이므로 (4)의 (i)은 (1)의 식이 됩니다. $C = \mathbb{Z}_2^n$이면 $C^\perp = \{0\}$이고, 모든 $e_x$를 고르게 더한 상태벡터가 $e_0$으로 갑니다. 이때 $z$만큼 옮겨도 $C$가 그대로이므로 상태벡터도 그대로이고, 오른쪽의 부호 $(-1)^{z \cdot 0} = 1$도 $z$에 달려 있지 않습니다.
:::

:::example[두 큐비트에서 $s = 11$]
$n = 2$, $s = 11$, $z = 01$이라 합시다. $z + s = 10$이므로 상태벡터는 $\tfrac{1}{\sqrt{2}}(e_{01} + e_{10})$입니다. $s \cdot y = y_1 + y_2 = 0$인 $y$는 $00$과 $11$이고, $z \cdot y = y_2$입니다. (4)의 (ii)에 의해 $\mathsf{H}^{\otimes 2}$를 쓰면 $\tfrac{1}{\sqrt{2}}(e_{00} - e_{11})$입니다. $z = 00$에서 시작하면 $\tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$이 그대로 돌아옵니다. 두 경우에 기준 측정의 확률은 같습니다.
:::

:::counterexample[부분공간이 아닌 집합]
$n = 2$이고 $D = \{00, 01, 10\}$이라 합시다. $D$는 $01 + 10 = 11$을 원소로 갖지 않으므로 부분공간이 아닙니다. $u = \tfrac{1}{\sqrt{3}}(e_{00} + e_{01} + e_{10})$에 $\mathsf{H}^{\otimes 2}$를 쓴 벡터의 값은 $y = 00$에서 $\tfrac{3}{2\sqrt{3}}$, $01$과 $10$에서 $\tfrac{1}{2\sqrt{3}}$, $11$에서 $-\tfrac{1}{2\sqrt{3}}$입니다. $0$인 값이 없고 절댓값도 같지 않습니다. 합이 지워지는 데에는 $C$가 덧셈에 닫혀 있다는 것이 쓰였습니다.
:::

## 확인 질문

:::check[$\mathsf{H}^{\otimes n}e_x$를 기준 측정으로 재면 $x$에 관해 무엇을 알 수 있습니까?]
아무것도 알 수 없습니다. (1)에 의해 모든 $y$에서 확률이 $2^{-n}$이고 $x$에 달려 있지 않습니다. $x$는 부호에만 들어 있습니다. $\mathsf{H}^{\otimes n}$을 한 번 더 쓰고 재면 (2)에 의해 $x$가 확률 $1$로 나옵니다.
:::

:::check[(4)의 식에 $\mathsf{H}^{\otimes n}$을 한 번 더 쓰면 처음으로 돌아옵니까?]
그렇습니다. $\mathsf{H}^{\otimes n}\varphi_{C^\perp}(w, z) = (-1)^{w \cdot z}\varphi_{(C^\perp)^\perp}(z, w)$이고, [[dual-code|쌍대 부호]]의 (4)에 의해 $(C^\perp)^\perp = C$입니다. 부호 $(-1)^{z \cdot w}$가 두 번 곱해져 $1$이 되므로 $\varphi_C(z, w)$입니다.
:::
