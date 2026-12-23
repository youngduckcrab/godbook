---
title: 헤케 작용소의 예
title_en: Examples of Hecke Operators
aliases: [무게 24 인 첨점 형식의 헤케 작용소, 무리수 헤케 고윳값, Hecke operators in weight 24, irrational Hecke eigenvalue]
kind: theorem
field: number-theory
msc: ["11F25", "11F30"]
level: undergrad
proof: full
summary: "무게 16 에서는 𝚫𝐄₄ 의 계수가 곱셈적이다. 무게 24 인 첨점 형식의 공간은 2차원이고, 기저 𝚫𝐄₄³, 𝚫² 에 관한 𝐓₂ 의 행렬을 셈하면 고윳값 540 ± 12√144169 를 얻는다. 두 고윳값은 유리수가 아니고, 각각에 q 의 계수가 1 인 헤케 고유형식이 하나씩 있다."
requires: [modular-form, hecke-operator, hecke-eigenform, modular-discriminant, q-expansion-of-eisenstein-series, matrix-in-bases-over-a-field, characteristic-polynomial-over-a-field, eigenvalue-over-a-field, square-root-exists, rational-and-irrational-numbers, hecke-operators-on-q-expansions, hecke-operators-commute, eisenstein-series-examples, ramanujan-tau-function, cusp-forms-are-multiples-of-discriminant, dimension-of-spaces-of-modular-forms, first-coefficients-determine-modular-form, determinant-over-a-commutative-ring, irrationality-of-square-root-of-nonsquare, basis-over-a-field, dimension-over-a-field, span-and-independence-over-a-field, q-expansion, modulus-of-complex-number]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "5.1절 Euler Products, Exercise 5.1, p.34"
    checked: original
    note: "(2)–(4)는 이 연습문제의 내용이다. 출처는 𝚫² 과 𝚫E₄³ 이 𝐒₂₄ 의 기저라는 것을 쓰고 T(2) 의 행렬과 고유벡터를 구하게 하며 소수 144169 가 나와야 한다고 적는다. T(2) 의 고유함수가 T(3) 의 고유함수이기도 하다는 것은 직접 셈하여 확인하게 한다. (4)에서는 두 고윳값이 서로 다르다는 것과 헤케 작용소의 교환으로 모든 소수의 고유벡터임을 얻는다. (1)의 무게 16 은 같은 쪽의 무게 목록에 있다."
  - ref: stein-modular-forms
    loc: "2.2절, Example 2.22, p.21; 2.5절 Computing Hecke Operators, Example 2.38, p.26–27, Conjecture 2.40, p.28; 2.8절 Exercise 2.8, p.33 과 그 풀이, p.194"
    checked: original
    note: "Example 2.38 은 2차원 공간 𝐌₁₂ 에서 T₂ 의 행렬과 고유벡터를 구한다. (2), (3)은 𝐒₂₄ 에서 하는 같은 종류의 셈이다. Conjecture 2.40 은 T₂ 의 특성다항식에 관한 추측이며 이 항목은 다루지 않는다. Example 2.22 는 𝐒₂₄ 의 기저를 q + 195660q³ + 12080128q⁴ − ⋯ 와 𝚫² = q² − 48q³ + 1080q⁴ − ⋯ 로 잡는다. '$h_{\\pm}$의 $q^4$의 계수를 두 가지로 셈하기'의 두 수 12080128 과 1080 이 이 두 형식의 q⁴ 의 계수이다. Exercise 2.8 은 𝐌₃₂ 에서 T₂ 의 행렬과 특성다항식을 구하게 하고, 풀이의 특성다항식에는 기약인 이차식이 들어 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 헤케 작용소 $\mathbf{T}_p$는 [[hecke-operator|헤케 작용소]], 헤케 고유형식은 [[hecke-eigenform|헤케 고유형식]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], 선형사상의 특성다항식은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (6), 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 제곱근은 [[square-root-exists|제곱근의 존재]], 유리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓴다.

1. (무게 $16$) $g = \mathbf{\Delta}\mathbf{E}_4 \in \mathbf{S}_{16}$은 헤케 고유형식이고
   $$
   \begin{aligned}
   \mathbf{T}_2 g &= 216\,g, \\
   \mathbf{T}_3 g &= -3348\,g
   \end{aligned}
   $$
   이다. $a_1(g) = 1$, $a_2(g) = 216$, $a_3(g) = -3348$, $a_4(g) = 13888$, $a_6(g) = -723168$이다.

**무게 $24$의 기저.** $f_1 = \mathbf{\Delta}\mathbf{E}_4^3$, $f_2 = \mathbf{\Delta}^2$이라 하자.

2. ($\mathbf{T}_2$의 행렬) $\mathcal{B} = f_1, f_2$는 $\mathbf{S}_{24}$의 기저이다.
   $$
   \begin{aligned}
   \mathbf{T}_2 f_1 &= 696\,f_1 + 20736000\,f_2, \\
   \mathbf{T}_2 f_2 &= f_1 + 384\,f_2
   \end{aligned}
   $$
   이고, 따라서 $\mathbf{T}_2 : \mathbf{S}_{24} \to \mathbf{S}_{24}$의 행렬은
   $$
   [\mathbf{T}_2]_{\mathcal{B}} = \begin{pmatrix} 696 & 1 \\ 20736000 & 384 \end{pmatrix}
   $$
   이다.
3. (**무리수인 고윳값**) 이 $\mathbf{T}_2$의 특성다항식은 $X^2 - 1080X - 20468736$이고, 고윳값은 서로 다른 두 실수
   $$
   \lambda_{\pm} = 540 \pm 12\sqrt{144169}
   $$
   이다. $\lambda_+$와 $\lambda_-$는 유리수가 아니다.
4. (무게 $24$의 고유형식)
   $$
   h_{\pm} = f_1 + (\lambda_{\pm} - 696)\,f_2
   $$
   는 $a_1(h_{\pm}) = 1$, $a_2(h_{\pm}) = \lambda_{\pm}$인 헤케 고유형식이다. $\mathbf{S}_{24}$에 드는 헤케 고유형식은 $h_+$와 $h_-$의 $0$이 아닌 상수배뿐이다. 특히 $f_1$과 $f_2$는 헤케 고유형식이 아니다.
:::

:::english
$\mathbf{S}_k$ is that of the entry on modular forms and cusp forms, the Hecke operator $\mathbf{T}_p$ that of the entry on Hecke operators, Hecke eigenforms are those of the entry on Hecke eigenforms, the function $\mathbf{\Delta}$ is that of the entry on the modular discriminant, and the normalized Eisenstein series $\mathbf{E}_4$ that of the entry on the $q$-expansion of Eisenstein series. The matrix $[T]_{\mathcal{B}}$ with respect to a basis is that of the entry on matrices with respect to bases over a field, the characteristic polynomial of a linear map that of (6) of the entry on the characteristic polynomial over a field, eigenvalues are those of the entry on eigenvalues over a field, square roots those of the entry on the existence of square roots, and rational numbers those of the entry on rational and irrational numbers. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient.

1. (Weight $16$) $g = \mathbf{\Delta}\mathbf{E}_4 \in \mathbf{S}_{16}$ is a Hecke eigenform, and
   $$
   \begin{aligned}
   \mathbf{T}_2 g &= 216\,g, \\
   \mathbf{T}_3 g &= -3348\,g.
   \end{aligned}
   $$
   Moreover $a_1(g) = 1$, $a_2(g) = 216$, $a_3(g) = -3348$, $a_4(g) = 13888$ and $a_6(g) = -723168$.

**A basis in weight $24$.** Let $f_1 = \mathbf{\Delta}\mathbf{E}_4^3$ and $f_2 = \mathbf{\Delta}^2$.

2. (The matrix of $\mathbf{T}_2$) $\mathcal{B} = f_1, f_2$ is a basis of $\mathbf{S}_{24}$. We have
   $$
   \begin{aligned}
   \mathbf{T}_2 f_1 &= 696\,f_1 + 20736000\,f_2, \\
   \mathbf{T}_2 f_2 &= f_1 + 384\,f_2,
   \end{aligned}
   $$
   so the matrix of $\mathbf{T}_2 : \mathbf{S}_{24} \to \mathbf{S}_{24}$ is
   $$
   [\mathbf{T}_2]_{\mathcal{B}} = \begin{pmatrix} 696 & 1 \\ 20736000 & 384 \end{pmatrix}.
   $$
3. (**Irrational eigenvalues**) The characteristic polynomial of this $\mathbf{T}_2$ is $X^2 - 1080X - 20468736$, and its eigenvalues are the two distinct real numbers
   $$
   \lambda_{\pm} = 540 \pm 12\sqrt{144169}.
   $$
   Neither $\lambda_+$ nor $\lambda_-$ is rational.
4. (Eigenforms of weight $24$) The functions
   $$
   h_{\pm} = f_1 + (\lambda_{\pm} - 696)\,f_2
   $$
   are Hecke eigenforms with $a_1(h_{\pm}) = 1$ and $a_2(h_{\pm}) = \lambda_{\pm}$. The Hecke eigenforms in $\mathbf{S}_{24}$ are exactly the nonzero scalar multiples of $h_+$ and $h_-$. In particular $f_1$ and $f_2$ are not Hecke eigenforms.
:::

## 직관

첨점 형식의 공간이 $1$차원이면 고유형식은 저절로 얻어집니다. 무게 $24$는 공간이 $2$차원이 되는 첫 무게입니다. 이제 헤케 작용소는 정말로 행렬이 되고, 고유형식은 행렬의 고유벡터를 구해야 나옵니다.

행렬을 구하는 데는 $q$와 $q^2$의 계수만 있으면 됩니다. 두 계수가 $\mathbf{S}_{24}$의 원소를 정하기 때문입니다. 나온 행렬의 성분은 모두 정수인데 고윳값은 무리수입니다. 그래서 계수가 모두 정수인 $\mathbf{\Delta}\mathbf{E}_4^3$과 $\mathbf{\Delta}^2$은 고유형식이 아니고, 고유형식의 계수에는 $\sqrt{144169}$가 나타납니다. $\mathbf{T}_2$ 하나의 고유벡터를 구했을 뿐인데 다른 모든 소수에서도 고유벡터가 되는 것은 헤케 작용소들이 서로 바뀌기 때문입니다.

## 증명

:::idea
[[hecke-operators-on-q-expansions|헤케 작용소와 q-전개]]의 (2)로 $\mathbf{T}_2 f_1$, $\mathbf{T}_2 f_2$의 $q$, $q^2$의 계수를 셈하고, 같은 계수를 갖는 $f_1$, $f_2$의 일차결합을 찾는다.
:::

:::hint
$f \in \mathbf{S}_{24}$이면 $a_1(\mathbf{T}_2 f) = a_2(f)$, $a_2(\mathbf{T}_2 f) = a_4(f) + 2^{23}a_1(f)$이다. $f_1$과 $f_2$의 $q^4$까지의 계수가 필요하다.
:::

:::hint
(4): [[hecke-operators-commute|헤케 작용소는 서로 바뀐다]]의 (3)을 $V = \mathbf{S}_{24}$, $p = 2$에 쓴다. 두 고유공간의 차원은 얼마인가?
:::

:::proof
**1의 증명.** 헤케 고유형식의 (6)에 의해 $g$는 $a_1(g) = 1$인 헤케 고유형식이고, 같은 항목의 (3)의 (i)에 의해 $\mathbf{T}_2 g = a_2(g)\,g$, $\mathbf{T}_3 g = a_3(g)\,g$이다. $\mathbf{E}_4 = 1 + 240q + 2160q^2 + \cdots$이고([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (1)) $\mathbf{\Delta} = q - 24q^2 + 252q^3 + \cdots$이므로([[ramanujan-tau-function|라마누잔 τ 함수]]의 (3))
$$
\begin{aligned}
a_2(g) &= 240 - 24 = 216, \\
a_3(g) &= 2160 - 24 \cdot 240 + 252 \\
&= -3348
\end{aligned}
$$
이다. 헤케 고유형식의 (3)의 (iv)와 (iii)에 의해 $a_4(g) = 216^2 - 2^{15} = 46656 - 32768 = 13888$이고 $a_6(g) = 216 \cdot (-3348) = -723168$이다.

**2의 증명.** $f_1$, $f_2 \in \mathbf{S}_{24}$이다([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (1)). $\mathbf{E}_4^3 = 1 + 720q + 179280q^2 + 16954560q^3 + \cdots$이므로(아이젠슈타인 급수의 예의 (2)) $f_1$의 계수는
$$
\begin{aligned}
a_1 &= 1, \qquad a_2 = 720 - 24 = 696, \\
a_4 &= 16954560 - 24 \cdot 179280 \\
&\quad + 252 \cdot 720 - 1472 \\
&= 12831808
\end{aligned}
$$
이고, $f_2$의 계수는
$$
\begin{aligned}
a_1 &= 0, \qquad a_2 = 1, \\
a_4 &= 2 \cdot 252 + (-24)^2 = 1080
\end{aligned}
$$
이다. $\alpha f_1 + \beta f_2$의 $q$, $q^2$의 계수는 $\alpha$, $696\alpha + \beta$이므로 둘 다 $0$이면 $\alpha = \beta = 0$이다. 곧 $f_1$, $f_2$는 일차독립이고, $\dim_{\mathbb{C}} \mathbf{S}_{24} = 2$이므로([[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (4)) 기저이다.

$\mathbf{S}_{24}$의 두 원소는 $q$와 $q^2$의 계수가 같으면 같다([[first-coefficients-determine-modular-form|처음 몇 계수가 모듈러 형식을 정한다]]의 (2). 상수항은 둘 다 $0$이다). 헤케 작용소와 q-전개의 (2)에 의해 $\mathbf{T}_2 f_1$의 두 계수는
$$
\begin{aligned}
a_1 &= 696, \\
a_2 &= 12831808 + 2^{23} \\
&= 12831808 + 8388608 \\
&= 21220416
\end{aligned}
$$
이고, $21220416 - 696^2 = 21220416 - 484416 = 20736000$이므로 $696f_1 + 20736000f_2$의 두 계수와 같다. $\mathbf{T}_2 f_2$의 두 계수는 $1$과 $1080 + 2^{23} \cdot 0 = 1080$이고, $1080 - 696 = 384$이므로 $f_1 + 384f_2$의 두 계수와 같다. 행렬의 열은 기저의 상의 좌표이다(체 위의 기저에 관한 행렬과 닮음의 (2)).

**3의 증명.** $2 \times 2$ 행렬식을 전개하면([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3))
$$
\begin{aligned}
&(696 - X)(384 - X) - 20736000 \\
&\quad = X^2 - 1080X + 267264 \\
&\qquad - 20736000 \\
&\quad = X^2 - 1080X - 20468736
\end{aligned}
$$
이다. $540^2 + 20468736 = 20760336 = 12^2 \cdot 144169$이므로 이 다항식은 $(X - 540)^2 - 12^2 \cdot 144169$이고, 그 근은 $\lambda_+$와 $\lambda_-$이다. 체 위의 특성다항식과 대수적 중복도의 (6)에 의해 이 둘이 고윳값 전체이다. $\sqrt{144169} > 0$이므로 $\lambda_+ \ne \lambda_-$이다.

$379^2 = 143641 < 144169 < 144400 = 380^2$이므로 $144169$는 제곱수가 아니고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{144169}$는 유리수가 아니다. $\lambda_{\pm}$가 유리수이면 $\sqrt{144169} = \pm(\lambda_{\pm} - 540)/12$도 유리수가 되어 모순이다.

**4의 증명.** $\lambda$를 $\lambda_+$나 $\lambda_-$라 하고 $h = f_1 + (\lambda - 696)f_2$라 하자. (2)에 의해
$$
\begin{aligned}
&\mathbf{T}_2 h = \bigl(696 + (\lambda - 696)\bigr)f_1 \\
&\;\; + \bigl(20736000 + 384(\lambda - 696)\bigr)f_2
\end{aligned}
$$
이다. $f_1$의 계수는 $\lambda$이다. $\lambda^2 = 1080\lambda + 20468736$이므로 $f_2$의 계수는
$$
\begin{aligned}
&20736000 + 384\lambda - 267264 \\
&\quad = 384\lambda + 20468736 \\
&\quad = \lambda^2 - 696\lambda = \lambda(\lambda - 696)
\end{aligned}
$$
이다. 따라서 $\mathbf{T}_2 h = \lambda h$이다. $a_1(h) = 1$이므로 $h$는 영함수가 아니고, $a_2(h) = 696 + (\lambda - 696) = \lambda$이다.

$h_+$와 $h_-$는 서로 다른 고윳값에 속하는 고유벡터이므로 일차독립이고(체 위의 고윳값과 대각화의 (3)의 (ii)), $\mathbf{S}_{24}$의 기저이다. $u = \alpha h_+ + \beta h_-$가 $\mathbf{T}_2 u = \lambda_+ u$를 만족하면 $\beta(\lambda_- - \lambda_+) = 0$이므로 $\beta = 0$이다. 곧 $\lambda_+$에 대한 고유공간은 $h_+$로 생성되는 $1$차원 공간이고, $\lambda_-$에 대해서도 같다. 헤케 작용소는 서로 바뀐다의 (3)에 의해 $h_+$와 $h_-$는 모든 소수 $l$에서 $\mathbf{T}_l$의 고유벡터이고, 따라서 헤케 고유형식이다.

거꾸로 $\mathbf{S}_{24}$에 드는 헤케 고유형식은 $\mathbf{T}_2$의 고유벡터이고, 그 고윳값은 (3)에 의해 $\lambda_+$나 $\lambda_-$이므로 $h_+$나 $h_-$의 $0$이 아닌 상수배이다. $\lambda_{\pm}$는 유리수가 아니어서 $696$이 아니므로 $f_1$은 이런 상수배가 아니고, $a_1(f_2) = 0$이므로 $f_2$도 아니다.
:::

## 예시와 반례

:::example[$h_{\pm}$의 $q^4$의 계수를 두 가지로 셈하기]
$q^4$의 계수는 식으로 바로 셈하면
$$
\begin{aligned}
&12831808 + 1080(\lambda_{\pm} - 696) \\
&\quad = 1080\lambda_{\pm} + 12080128
\end{aligned}
$$
입니다. 헤케 고유형식의 (3)의 (iv)로 셈하면 $\lambda_{\pm}^2 - 2^{23}$이고, $\lambda_{\pm}^2 = 1080\lambda_{\pm} + 20468736$을 넣으면
$$
\begin{aligned}
&1080\lambda_{\pm} + 20468736 - 8388608 \\
&\quad = 1080\lambda_{\pm} + 12080128
\end{aligned}
$$
로 같습니다. 어림값은 $\lambda_+ = 5096.35\cdots$, $\lambda_- = -4016.35\cdots$입니다.
:::

:::counterexample[$\mathbf{\Delta}\mathbf{E}_4^3$의 계수]
무게 $16$의 $\mathbf{\Delta}\mathbf{E}_4$와 모양이 비슷한 $f_1 = \mathbf{\Delta}\mathbf{E}_4^3$은 $q$의 계수가 $1$이지만 헤케 고유형식의 (3)의 (iv)를 만족하지 않습니다. $a_2(f_1)^2 - 2^{23} = 484416 - 8388608 = -7904192$이고 $a_4(f_1) = 12831808$입니다. 두 수의 차는 $20736000$이고, 이것은 행렬의 왼쪽 아래 성분입니다.
:::

## 확인 질문

:::check[무게 $24$인 헤케 고유형식은 $h_{\pm}$의 상수배뿐인가?]
아닙니다. (4)는 첨점 형식만 말합니다. $\mathbf{E}_{24}$도 헤케 고유형식입니다(헤케 고유형식의 (5)). $\mathbf{T}_2$에 대한 고윳값은 $1 + 2^{23} = 8388609$입니다.
:::

:::check[$\lambda_+$와 $\lambda_-$의 합과 곱은 셈하지 않고도 정수임을 어떻게 알 수 있는가?]
합과 곱은 특성다항식의 계수에서 읽습니다. 합은 $1080$, 곱은 $-20468736$입니다. 행렬의 성분이 정수이면 특성다항식의 계수는 성분의 합, 차, 곱이므로 정수입니다.
:::
