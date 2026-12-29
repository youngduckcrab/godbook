---
title: 법 n 의 곱셈 작용소
title_en: Modular Multiplication Operator
aliases: [modular multiplication operator, 모듈러 곱셈 작용소, 법 n 의 곱셈이 주는 유니터리 사상, 위수 찾기의 유니터리 사상]
kind: proposition
field: quantum-theory
msc: ["81P68", "11A07"]
level: undergrad
summary: "n 과 서로소인 a 를 곱하는 전단사가 ℤₙ 의 상태공간에 주는 유니터리 사상 M 을 다룬다. a 의 위수가 r 이면 a 의 거듭제곱들에서 만든 r 개의 벡터가 M 의 고유벡터이고 고윳값의 편각에 r 이 들어 있으며, 1 에 해당하는 기준 기저의 벡터가 이 고유벡터들의 고른 일차결합임을 증명한다. 큐비트의 레지스터로 옮겨도 위상 추정의 확률이 같음도 보인다."
requires: [quantum-register, joint-register, partial-measurement-of-a-joint-register, general-measurement, unitary-map, eigenvalue-over-a-field, integers-modulo-n, residues-modulo-n, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, prime-power-divisors, coprime-to-modulus, order-modulo-n, euler-phi-function, roots-of-unity, addition-law-of-complex-exponential, complex-finite-sum, quantum-fourier-transform, quantum-fourier-transform-circuit, phase-estimation, reversible-computation-of-functions]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.3절 Shor's algorithm, pp.217–222, 226"
    checked: original
    note: "M_a 의 정의와 유니터리라는 설명(p.218), 고유벡터와 고윳값(pp.219–220), 1 의 기준 기저 벡터가 고유벡터들의 고른 일차결합이라는 식(p.226)이 이 항목의 정의와 (2), (3)이다. 출처의 고유벡터에도 1/√r 이 붙어 있다. 이 고유벡터들 말고도 고유벡터가 더 있다는 말은 p.219 에 있고, (4)가 이들이 어디의 기저인지를 적는다. (5)의 나머지 비트열을 그대로 두는 방법은 pp.220–221 에 있고, 거듭제곱의 작용소를 a 의 거듭제곱의 나머지로 바꾸어 만드는 방법은 p.222 에 있다. 예시 '$n = 15$, $a = 2$'는 p.218 의 예와 같은 n, a 를 쓴다."
  - ref: cleve-quantum-algorithms-revisited
    loc: "6절 The Order-Finding Problem, pp.12–13"
    checked: original
    note: "p.12 의 식 (6.1), (6.2)가 고유벡터와 고윳값((2))이고, p.13 의 식 (6.4)가 (3)의 e_1 의 식이다. 식 (6.4)의 오른쪽에는 계수 1/√r 이 적혀 있지 않다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/shor/Shor.v:24 (ψ), :253 ψ_pure_state_vector, :314 sum_of_ψ_is_one, :412 MMI_eigen, :474 ψ_perp"
    checked: original
    note: "큐비트의 레지스터 위에서 고유벡터를 정의하고, 그 길이가 1 이고 서로 수직이라는 것과 (2)의 고윳값, (3)의 e_1 의 식에 해당하는 보조정리를 형식 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, $e_x$, 작용소, 줄임 $ST$, $\mathsf{I}$, 정규직교 족과 정규직교 기저 족, 전단사가 주는 $U_\theta$는 [[quantum-register|레지스터와 상태공간]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $\mathbb{Z}_n$과 동치류 $[y]$는 [[integers-modulo-n|법 n의 정수]], 나머지는 [[residues-modulo-n|법 n에 대한 나머지]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], $0$ 이상인 정수를 지수로 하는 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], $\operatorname{ord}_n(a)$는 [[order-modulo-n|법 n에서의 위수]]의 것이다. $\operatorname{val}$은 [[quantum-fourier-transform-circuit|푸리에 변환의 회로]], 위상 추정과 "결과가 $k$이다"는 [[phase-estimation|위상 추정]], 비트열의 전단사 $f$가 주는 $\Pi_f$는 [[reversible-computation-of-functions|함수의 가역 계산]]의 것이다.

$n$이 자연수이고 $a$가 $\gcd(a, n) = 1$인 정수이며 $r = \operatorname{ord}_n(a)$라 하자. [[quantum-fourier-transform|양자 푸리에 변환]]에서처럼 레지스터 $\mathbb{Z}_n$에서 정수 $y$에 대한 $e_{[y]}$를 $e_y$로 줄여 쓴다. $e_y = e_z$인 것은 정확히 $y \equiv z \pmod n$일 때이다.

**곱셈 작용소.** $[y]$를 $[ay]$로 보내는 함수 $\eta_a : \mathbb{Z}_n \to \mathbb{Z}_n$은 전단사이다(아래 증명). 이 전단사가 주는 유니터리 사상
$$
M_a = U_{\eta_a}
$$
를 **법 $n$에서 $a$의 곱셈 작용소**라 한다. 곧 모든 정수 $y$에서 $M_ae_y = e_{ay}$이다. $n$은 문맥에서 고정한다.

**궤도의 벡터.** 정수 $c$에 대하여
$$
w_c = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} \exp\Bigl( -\frac{2\pi i cj}{r} \Bigr)\, e_{a^j}
$$
로 둔다. 여기서 $i$는 허수단위이고 $j$가 합의 첨자이다.

다음이 성립한다. 아래에서 $b$는 $\gcd(b, n) = 1$인 정수이고 $x$는 $0$ 이상인 정수이다.

1. (계산 규칙)
   - (i) $M_a = M_b$인 것은 정확히 $a \equiv b \pmod n$일 때이다.
   - (ii) $M_aM_b = M_{ab}$이고 $M_a^x = M_{a^x}$이다.
   - (iii) $M_a^x = \mathsf{I}$인 것은 정확히 $r \mid x$일 때이다. $M_a^* = M_a^{r-1}$이고, $ab \equiv 1 \pmod n$이면 $M_a^* = M_b$이다.
   - (iv) (제곱을 되풀이하기) $0$ 이상인 정수 $j$마다 $a^{2^j}$을 $n$으로 나눈 나머지를 $a_j$라 하면 $M_a^{2^j} = M_{a_j}$이고, $a_{j+1}$은 $a_j^2$을 $n$으로 나눈 나머지이다.
2. (고유벡터) $c$, $c'$이 정수라 하자. $c \equiv c' \pmod r$이면 $w_c = w_{c'}$이다. $(w_c)_{0 \le c \le r-1}$은 정규직교 족이고
   $$
   M_aw_c = \exp\Bigl( \frac{2\pi i c}{r} \Bigr) w_c
   $$
   이다.
3. (거듭제곱의 벡터를 고유벡터로 쓰기) 모든 정수 $j \ge 0$에서
   $$
   e_{a^j} = \frac{1}{\sqrt{r}} \sum_{c=0}^{r-1} \exp\Bigl( \frac{2\pi i cj}{r} \Bigr)\, w_c
   $$
   이다. 특히 $e_1 = \tfrac{1}{\sqrt{r}} \sum_{c=0}^{r-1} w_c$이다.
4. (어디의 기저인가) $e_{a^0}, e_{a^1}, \dots, e_{a^{r-1}}$의 일차결합 전체로 된 $\mathbb{C}^{\mathbb{Z}_n}$의 부분공간을 $E$라 하자. $(w_c)_{0 \le c \le r-1}$은 $E$의 정규직교 기저 족이고 $\dim_{\mathbb{C}} E = r$이다. 이것이 $\mathbb{C}^{\mathbb{Z}_n}$의 정규직교 기저 족인 것은 정확히 $n = 1$일 때이다.
5. (큐비트로 옮기기) $l$이 $n \le 2^l$인 자연수라 하자. 함수 $f_a : \mathbb{Z}_2^l \to \mathbb{Z}_2^l$을 다음과 같이 정한다. $\operatorname{val}(x) < n$이면 $f_a(x)$는 $\operatorname{val}(f_a(x))$가 $a \operatorname{val}(x)$를 $n$으로 나눈 나머지인 비트열이고, $\operatorname{val}(x) \ge n$이면 $f_a(x) = x$이다. $0 \le y \le n - 1$인 정수 $y$마다 $e_{[y]}$를 $e_{\operatorname{val}^{-1}(y)}$로 보내는 $T \in L(\mathbb{C}^{\mathbb{Z}_n}, \mathbb{C}^{\mathbb{Z}_2^l})$을 둔다.
   - (i) $f_a$는 전단사이고, $ab \equiv 1 \pmod n$이면 $f_a^{-1} = f_b$이다. $a \equiv b \pmod n$이면 $f_a = f_b$이고, $\Pi_{f_a}^x = \Pi_{f_{a^x}}$이다.
   - (ii) $T$는 유니터리 사상이고 $\Pi_{f_a}T = TM_a$이다.
   - (iii) $N$이 자연수이고 $v$가 $\mathbb{Z}_n$의 상태벡터이면 $Tv$는 $\mathbb{Z}_2^l$의 상태벡터이고, $0 \le k \le N - 1$인 모든 정수 $k$에서 $M_a$와 $v$로 하는 위상 추정의 결과가 $k$일 확률은 $\Pi_{f_a}$와 $Tv$로 하는 위상 추정의 결과가 $k$일 확률과 같다.
:::

:::english
Registers, $e_x$, operators, the abbreviation $ST$, $\mathsf{I}$, orthonormal families, orthonormal basis families and the operator $U_\theta$ of a bijection are as in the entry on registers and state spaces; unitary maps, eigenvalues and eigenvectors are as in their entries. $\mathbb{Z}_n$, the classes $[y]$, remainders, congruence, $\gcd$, powers of integers with nonnegative exponents and $\operatorname{ord}_n(a)$ are as in number theory. $\operatorname{val}$ is from the circuit for the Fourier transform, phase estimation and "the outcome is $k$" are from phase estimation, and $\Pi_f$, for a bijection $f$ of bit strings, is from reversible computation of functions.

Let $n$ be a positive integer, let $a$ be an integer with $\gcd(a, n) = 1$, and let $r = \operatorname{ord}_n(a)$. As for the quantum Fourier transform, for an integer $y$ we abbreviate $e_{[y]}$ in the register $\mathbb{Z}_n$ to $e_y$. We have $e_y = e_z$ if and only if $y \equiv z \pmod n$.

**The multiplication operator.** The function $\eta_a : \mathbb{Z}_n \to \mathbb{Z}_n$ sending $[y]$ to $[ay]$ is a bijection (proved below). The unitary map $M_a = U_{\eta_a}$ of this bijection is called the **multiplication operator of $a$ modulo $n$**. Thus $M_ae_y = e_{ay}$ for all integers $y$. The modulus $n$ is fixed by the context.

**The vectors of the orbit.** For an integer $c$ put
$$
w_c = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} \exp\Bigl( -\frac{2\pi i cj}{r} \Bigr)\, e_{a^j}.
$$
Here $i$ is the imaginary unit and $j$ is the summation index.

The following hold. Below, $b$ is an integer with $\gcd(b, n) = 1$ and $x$ is a nonnegative integer.

1. (Rules)
   - (i) $M_a = M_b$ if and only if $a \equiv b \pmod n$.
   - (ii) $M_aM_b = M_{ab}$ and $M_a^x = M_{a^x}$.
   - (iii) $M_a^x = \mathsf{I}$ if and only if $r \mid x$. We have $M_a^* = M_a^{r-1}$, and if $ab \equiv 1 \pmod n$ then $M_a^* = M_b$.
   - (iv) (Repeated squaring) For each integer $j \ge 0$ let $a_j$ be the remainder of $a^{2^j}$ on division by $n$. Then $M_a^{2^j} = M_{a_j}$, and $a_{j+1}$ is the remainder of $a_j^2$ on division by $n$.
2. (Eigenvectors) Let $c$, $c'$ be integers. If $c \equiv c' \pmod r$ then $w_c = w_{c'}$. The family $(w_c)_{0 \le c \le r-1}$ is orthonormal, and
   $$
   M_aw_c = \exp\Bigl( \frac{2\pi i c}{r} \Bigr) w_c.
   $$
3. (The vectors of the powers in terms of the eigenvectors) For all integers $j \ge 0$,
   $$
   e_{a^j} = \frac{1}{\sqrt{r}} \sum_{c=0}^{r-1} \exp\Bigl( \frac{2\pi i cj}{r} \Bigr)\, w_c.
   $$
   In particular $e_1 = \tfrac{1}{\sqrt{r}} \sum_{c=0}^{r-1} w_c$.
4. (Of which space it is a basis) Let $E$ be the subspace of $\mathbb{C}^{\mathbb{Z}_n}$ consisting of all linear combinations of $e_{a^0}, e_{a^1}, \dots, e_{a^{r-1}}$. Then $(w_c)_{0 \le c \le r-1}$ is an orthonormal basis family of $E$, and $\dim_{\mathbb{C}} E = r$. It is an orthonormal basis family of $\mathbb{C}^{\mathbb{Z}_n}$ if and only if $n = 1$.
5. (Passing to qubits) Let $l$ be a positive integer with $n \le 2^l$. Define $f_a : \mathbb{Z}_2^l \to \mathbb{Z}_2^l$ as follows. If $\operatorname{val}(x) < n$, then $f_a(x)$ is the bit string for which $\operatorname{val}(f_a(x))$ is the remainder of $a \operatorname{val}(x)$ on division by $n$; if $\operatorname{val}(x) \ge n$, then $f_a(x) = x$. Let $T \in L(\mathbb{C}^{\mathbb{Z}_n}, \mathbb{C}^{\mathbb{Z}_2^l})$ send $e_{[y]}$ to $e_{\operatorname{val}^{-1}(y)}$ for each integer $y$ with $0 \le y \le n - 1$.
   - (i) $f_a$ is a bijection, and $f_a^{-1} = f_b$ if $ab \equiv 1 \pmod n$. If $a \equiv b \pmod n$ then $f_a = f_b$, and $\Pi_{f_a}^x = \Pi_{f_{a^x}}$.
   - (ii) $T$ is a unitary map and $\Pi_{f_a}T = TM_a$.
   - (iii) If $N$ is a positive integer and $v$ is a state vector of $\mathbb{Z}_n$, then $Tv$ is a state vector of $\mathbb{Z}_2^l$, and for every integer $k$ with $0 \le k \le N - 1$ the probability that phase estimation with $M_a$ and $v$ has outcome $k$ equals the probability that phase estimation with $\Pi_{f_a}$ and $Tv$ has outcome $k$.
:::

## 직관

$1, a, a^2, \dots$를 법 $n$에서 차례로 적으면 $r$걸음 만에 $1$로 돌아옵니다. $M_a$는 이 바퀴를 한 칸 돌리는 사상입니다. 바퀴의 칸마다 위상을 $\tfrac{c}{r}$바퀴씩 거꾸로 돌려 놓은 벡터가 $w_c$이고, 한 칸을 돌리면 모든 칸의 위상이 한꺼번에 $\tfrac{c}{r}$바퀴만큼 앞으로 갑니다. 그래서 $w_c$는 고유벡터이고, 고윳값의 편각 $2\pi \tfrac{c}{r}$ 안에 위수 $r$이 분모로 들어 있습니다.

$w_c$를 만들려면 $r$을 알아야 할 것처럼 보입니다. 하지만 (3)에 의해 $w_c$들을 고르게 더한 것은 $r$과 상관없이 적을 수 있는 벡터 $e_1$입니다. 고유벡터 하나를 따로 만드는 대신 $e_1$을 넣으면, 위상 추정은 $c$를 고르게 고른 것과 같은 확률로 $\tfrac{c}{r}$의 어림값을 줍니다.

(4)는 이 고유벡터들이 상태공간 전체를 채우지 않는다고 말합니다. $a$의 거듭제곱에 나오지 않는 나머지들은 다른 바퀴에 놓여 있습니다. $e_1$이 $E$에 들어 있으므로 $e_1$에서 시작하는 계산에는 다른 바퀴가 나타나지 않습니다.

기호 $M_a$는 [[general-measurement|일반 측정과 크라우스 족]]에서 결과 $a$의 측정 작용소에도 씁니다. 여기의 $M_a$는 측정과 상관없는 유니터리 사상입니다.

## 증명

:::idea
$M_a$는 $e_{a^j}$를 $e_{a^{j+1}}$로 보내는 순환이고, $w_c$는 이 순환에 맞춘 푸리에 변환의 열이다. 직교와 (3)은 $1$의 거듭제곱근의 합으로 나온다. (5)는 $T$가 두 작용소를 이어 준다는 것과, 재지 않는 쪽에 쓴 유니터리 사상은 확률을 바꾸지 않는다는 것이다.
:::

:::hint
$a \cdot a^{r-1} \equiv 1 \pmod n$입니다. 이것으로 $\eta_a$의 역함수를 적어 봅시다.
:::

:::hint
$j$에 대하여 $\exp(-2\pi i cj/r)\,e_{a^j}$은 $j$를 $j + r$로 바꾸어도 그대로입니다. 합의 범위를 $0, \dots, r - 1$에서 $1, \dots, r$로 옮겨도 됩니다.
:::

:::hint
(5)의 (iii)에서는 $\Lambda_N(\Pi_{f_a})(\mathsf{I} \otimes T)$와 $(\mathsf{I} \otimes T)\Lambda_N(M_a)$를 $e_x \otimes v$에서 견주어 봅시다.
:::

:::proof
$\exp$의 계산에는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]을, 합동식의 곱에는 [[congruence-arithmetic|합동의 계산]]을 쓴다. 법 n에서의 위수를 **O** 로 줄여 쓴다.

**정의.** $\mathbb{Z}_n$의 곱셈으로 $\eta_a([y]) = [a][y]$이므로 $\eta_a$는 대표 $y$를 잡는 방법과 상관없이 정해진다(법 n의 정수의 (2)). $r \ge 1$이고 $a \cdot a^{r-1} = a^r \equiv 1 \pmod n$이다(O 의 (1)). 따라서 $[y]$를 $[a^{r-1}y]$로 보내는 함수를 $\eta_a$와 어느 순서로 합성해도 항등함수이고, $\eta_a$는 전단사이다. 레지스터와 상태공간의 (4)에 의해 $M_a$는 유니터리 사상이고 $M_ae_y = e_{ay}$이다. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (2), (1)에 의해 $ab$, $a^x$, $a_j$도 $n$과 서로소이므로 $M_{ab}$, $M_{a^x}$, $M_{a_j}$가 정해진다($a^0 = 1$이고 $\gcd(1, n) = 1$이다).

**(1)** 작용소는 $e_0, \dots, e_{n-1}$에서의 값으로 정해진다. (i) $a \equiv b$이면 모든 $y$에서 $ay \equiv by$이므로 $M_a = M_b$이다. $M_a = M_b$이면 $e_a = M_ae_1 = M_be_1 = e_b$이므로 $a \equiv b$이다. (ii) $M_aM_be_y = e_{aby} = M_{ab}e_y$이다. $M_a^0 = \mathsf{I} = M_1$이고 $M_a^{x+1} = M_aM_{a^x} = M_{a^{x+1}}$이므로 귀납법으로 $M_a^x = M_{a^x}$이다. (iii) (ii)와 (i)에 의해 $M_a^x = \mathsf{I} = M_1$인 것은 정확히 $a^x \equiv 1$일 때이고, O 의 (2)에 의해 이것은 정확히 $r \mid x$일 때이다. $ab \equiv 1$이면 $M_aM_b = M_{ab} = \mathsf{I}$이고, 레지스터와 상태공간의 (3)의 (ii)에 의해 $M_a^* = M_a^{-1}$이므로 $M_b = M_a^*$이다. $b = a^{r-1}$로 두면 $M_a^* = M_{a^{r-1}} = M_a^{r-1}$이다. (iv) $a_j \equiv a^{2^j}$이므로 (ii)와 (i)에 의해 $M_a^{2^j} = M_{a^{2^j}} = M_{a_j}$이다. $a^{2^{j+1}} = (a^{2^j})^2 \equiv a_j^2$이므로 두 수를 $n$으로 나눈 나머지는 같고, 그것이 $a_{j+1}$이다.

**(2)** $j \ge 0$에 대하여 $g_c(j) = \exp(-2\pi i cj/r)\,e_{a^j}$으로 두자. $j$가 정수이고 $c \equiv c' \pmod r$이면 $r \mid cj - c'j$이므로 [[roots-of-unity|1 의 거듭제곱근]]의 (1)에 의해 $\exp(-2\pi i cj/r) = \exp(-2\pi i c'j/r)$이고, 따라서 $w_c = w_{c'}$이다. 같은 까닭과 $a^{j+r} = a^ja^r \equiv a^j$에 의해 $g_c(j + r) = g_c(j)$이다. 이제
$$
\begin{aligned}
M_ag_c(j) &= \exp\Bigl( -\frac{2\pi i cj}{r} \Bigr) e_{a^{j+1}} \\
&= \exp\Bigl( \frac{2\pi i c}{r} \Bigr) g_c(j + 1)
\end{aligned}
$$
이고, $g_c(r) = g_c(0)$이므로 $\sum_{j=0}^{r-1} g_c(j + 1) = \sum_{j=0}^{r-1} g_c(j)$이다. $M_a$는 선형이므로 $M_aw_c = \exp(2\pi i c/r)w_c$이다.

$0 \le j < j' \le r - 1$이면 O 의 (3)에 의해 $a^j \not\equiv a^{j'}$이므로 $(e_{a^j})_{0 \le j \le r-1}$은 정규직교 족이다. 내적은 둘째 자리에 켤레가 붙으므로 정수 $c$, $c'$에 대하여
$$
\begin{aligned}
&\langle w_c, w_{c'} \rangle \\
&\quad = \frac{1}{r} \sum_{j=0}^{r-1} \exp\Bigl( -\frac{2\pi i(c - c')j}{r} \Bigr)
\end{aligned}
$$
이다. $z = \exp(-2\pi i(c - c')/r)$로 두면 오른쪽은 $\tfrac{1}{r}\sum_{j=0}^{r-1} z^j$이고 $z^r = 1$이다. $c = c'$이면 $z = 1$이고 값은 $1$이다. $0 \le c, c' \le r - 1$이고 $c \ne c'$이면 $r \nmid c - c'$이므로 1 의 거듭제곱근의 (1)에 의해 $z \ne 1$이고, [[complex-finite-sum|복소수의 유한 합]]의 (9)에 의해 값은 $0$이다. 따라서 $(w_c)_{0 \le c \le r-1}$은 정규직교 족이다.

**(3)** $w_c$의 정의를 넣고 합의 순서를 바꾸면
$$
\begin{aligned}
&\sum_{c=0}^{r-1} \exp\Bigl( \frac{2\pi i cj}{r} \Bigr) w_c \\
&= \frac{1}{\sqrt{r}} \sum_{t=0}^{r-1} \sum_{c=0}^{r-1} \exp\Bigl( \frac{2\pi i c(j - t)}{r} \Bigr) e_{a^t}
\end{aligned}
$$
이다. (2)의 증명과 같은 계산으로 안쪽 합은 $t \equiv j \pmod r$이면 $r$이고 아니면 $0$이다. $0 \le t \le r - 1$에서 $t \equiv j$인 $t$는 하나뿐이고, 그때 O 의 (3)에 의해 $e_{a^t} = e_{a^j}$이다. 따라서 오른쪽은 $\sqrt{r}\,e_{a^j}$이다. 양변을 $\sqrt{r}$로 나누면 첫 식이고, $j = 0$으로 두면 $e_1$의 식이다.

**(4)** $w_c$는 정의에 의해 $E$에 속하고, (3)에 의해 $E$의 모든 벡터는 $w_0, \dots, w_{r-1}$의 일차결합이다. (2)와 합치면 $(w_c)_{0 \le c \le r-1}$은 $E$의 정규직교 기저 족이고, 레지스터와 상태공간의 (1)의 (iii)에 의해 $\dim_{\mathbb{C}} E = r$이다. 같은 번호에 의해 이것이 $\mathbb{C}^{\mathbb{Z}_n}$의 정규직교 기저 족인 것은 정확히 $r = n$일 때이다. $n = 1$이면 O 의 (9)에 의해 $r = 1 = n$이다. $n \ge 2$이면 O 의 (4)와 [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $r \le \varphi(n) \le n - 1 < n$이다.

**(5)** 푸리에 변환의 회로의 (1)에 의해 $\operatorname{val}$은 $\mathbb{Z}_2^l$에서 $\{0, 1, \dots, 2^l - 1\}$로의 전단사이다. 나머지는 $0$ 이상 $n - 1$ 이하이고 $n \le 2^l$이므로 $f_a(x)$가 하나로 정해진다.

(i) $A = \{x \in \mathbb{Z}_2^l : \operatorname{val}(x) < n\}$이라 하자. $f_a$는 $A$를 $A$로, 나머지를 그대로 보낸다. $x \in A$이고 $y = \operatorname{val}(x)$이면 $\operatorname{val}(f_a(x)) \equiv ay \pmod n$이다. 따라서 $x \in A$이면 $\operatorname{val}(f_b(f_a(x))) \equiv bay \pmod n$이고, 이것은 $\operatorname{val}(f_{ba}(x))$와 합동이다. 둘 다 $0$ 이상 $n - 1$ 이하이므로 법과 서로소인 수의 성질의 (5)에 의해 같다. $x \notin A$이면 $f_b(f_a(x)) = x = f_{ba}(x)$이다. 곧 $f_b \circ f_a = f_{ba}$이다. 같은 까닭으로 $a \equiv b$이면 $f_a = f_b$이고, $f_1$은 항등함수이다. $ab \equiv 1$이면 $f_b \circ f_a = f_a \circ f_b = f_1$이므로 $f_a$는 전단사이고 $f_a^{-1} = f_b$이다. 그런 $b$로 $a^{r-1}$이 있으므로 $f_a$는 언제나 전단사이다. 레지스터와 상태공간의 (4)에 의해 $\Pi_{f_a}^x = \Pi_{f_{a^x}}$이다(귀납법, $\Pi_{f_1} = \mathsf{I}$).

(ii) $0 \le y \le n - 1$에서 $\operatorname{val}^{-1}(y)$는 서로 다르므로 레지스터와 상태공간의 (3)의 (i)에 의해 $T$는 유니터리 사상이다. $0 \le y \le n - 1$이고 $ay$를 $n$으로 나눈 나머지가 $y'$이면
$$
\begin{aligned}
\Pi_{f_a}Te_{[y]} &= e_{f_a(\operatorname{val}^{-1}(y))} = e_{\operatorname{val}^{-1}(y')} \\
&= Te_{[y']} = TM_ae_{[y]}
\end{aligned}
$$
이다. 따라서 $\Pi_{f_a}T = TM_a$이다.

(iii) $T$가 유니터리 사상이므로 $\lVert Tv \rVert = \lVert v \rVert = 1$이다. (ii)를 되풀이해 쓰면 $\Pi_{f_a}^xT = TM_a^x$이므로, $0 \le x \le N - 1$과 $u \in \mathbb{C}^{\mathbb{Z}_n}$에서
$$
\begin{aligned}
&\Lambda_N(\Pi_{f_a})(\mathsf{I} \otimes T)(e_x \otimes u) \\
&\quad = e_x \otimes \Pi_{f_a}^xTu = e_x \otimes TM_a^xu \\
&\quad = (\mathsf{I} \otimes T)\Lambda_N(M_a)(e_x \otimes u)
\end{aligned}
$$
이다. $e_x \otimes u$들의 일차결합이 $\mathbb{C}^{\mathbb{Z}_N \times \mathbb{Z}_n}$ 전체이므로([[joint-register|합친 레지스터와 텐서곱]]의 (1)의 (ii)) $\Lambda_N(\Pi_{f_a})(\mathsf{I} \otimes T) = (\mathsf{I} \otimes T)\Lambda_N(M_a)$이다. 합친 레지스터와 텐서곱의 (2)의 (iii)에 의해 $\mathsf{F}_N \otimes \mathsf{I}$와 $\mathsf{F}_N^* \otimes \mathsf{I}$도 $\mathsf{I} \otimes T$와 순서를 바꿀 수 있으므로($\mathsf{I}$는 그때그때의 공간의 것이다)
$$
\begin{aligned}
&E_N(\Pi_{f_a})(e_0 \otimes Tv) \\
&\quad = (\mathsf{I} \otimes T)E_N(M_a)(e_0 \otimes v)
\end{aligned}
$$
이다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (3)의 (i)에 의해, 둘째 레지스터에 쓴 유니터리 사상 $T$는 첫 레지스터를 잰 결과의 확률을 바꾸지 않는다.
:::

## 예시와 반례

:::example[$n = 15$, $a = 2$]
$2$의 거듭제곱을 $15$로 나눈 나머지는 $1, 2, 4, 8$이고 그다음에 $1$로 돌아오므로 $r = 4$입니다. $\exp(-2\pi i/4) = -i$이므로
$$
w_1 = \tfrac{1}{2}( e_1 - i\,e_2 - e_4 + i\,e_8 )
$$
입니다. $M_2$를 쓰면
$$
\begin{aligned}
M_2w_1 &= \tfrac{1}{2}( e_2 - i\,e_4 - e_8 + i\,e_1 ) \\
&= i\,w_1
\end{aligned}
$$
이고, 고윳값은 $\exp(2\pi i/4) = i$입니다. $w_0 + w_1 + w_2 + w_3 = 2e_1$도 성분마다 확인할 수 있습니다. 예컨대 $e_2$의 계수는 $\tfrac{1}{2}(1 - i - 1 + i) = 0$입니다.

$E$의 차원은 $4$이고 $\mathbb{C}^{\mathbb{Z}_{15}}$의 차원은 $15$입니다. $M_2$는 $3, 6, 12, 9$도 한 바퀴로 돌리고, $5$와 $10$은 서로 바꾸고, $0$은 그대로 둡니다.
:::

:::example[$n = 21$, $a = 2$ 의 거듭제곱의 작용소]
(1)의 (iv)의 나머지는 $a_0 = 2$, $a_1 = 4$, $a_2 = 16$이고, $16^2 = 256 = 12 \cdot 21 + 4$이므로 $a_3 = 4$, $a_4 = 16$입니다. 따라서 $M_2^{16} = M_{16}$입니다. $M_2$를 열여섯 번 쓰는 대신, 정수를 네 번 제곱해 얻은 $16$의 곱셈 작용소를 한 번 쓰면 됩니다.
:::

:::example[$r = 1$]
$a \equiv 1 \pmod n$이면 $r = 1$이고 $M_a = \mathsf{I}$입니다. $w_0 = e_1$ 하나뿐이고 고윳값은 $1$입니다. $n = 2$이면 $n$과 서로소인 $a$는 홀수뿐이므로 언제나 이 경우입니다. 이때도 $E$는 $e_1$의 배수로 된 $1$차원 공간이고 $\mathbb{C}^{\mathbb{Z}_2}$ 전체가 아닙니다.
:::

:::counterexample[$\gcd(a, n) > 1$ 이면 유니터리 사상이 나오지 않는다]
$n = 6$, $a = 2$이면 $[1]$과 $[4]$가 모두 $[2]$로 갑니다. $[y]$를 $[2y]$로 보내는 함수가 단사가 아니므로, $e_y$를 $e_{2y}$로 보내는 작용소는 서로 직교하는 $e_1$과 $e_4$를 같은 벡터로 보내고 유니터리 사상이 아닙니다.
:::

## 확인 질문

:::check[$ab \equiv 1 \pmod n$ 이면 $M_bw_c$ 는 무엇입니까?]
$\exp(-2\pi i c/r)w_c$입니다. (1)의 (iii)에 의해 $M_b = M_a^{-1}$이고, $M_aw_c = \exp(2\pi i c/r)w_c$의 양변에 $M_a^{-1}$을 쓰면 됩니다.
:::

:::check[$n = 7$, $a = 3$ 일 때 $(w_c)$ 에 벡터 하나를 더해 $\mathbb{C}^{\mathbb{Z}_7}$ 의 정규직교 기저 족을 만들 수 있습니까?]
$3$의 거듭제곱을 $7$로 나눈 나머지는 $1, 3, 2, 6, 4, 5$이므로 $r = 6$입니다. $E$는 $e_1, \dots, e_6$의 일차결합 전체이고, $e_0$은 이들과 직교하는 상태벡터입니다. 따라서 $w_0, \dots, w_5$에 $e_0$을 더하면 원소가 $7$개인 정규직교 족이고, 이것은 정규직교 기저 족입니다. $M_3e_0 = e_0$이므로 이 기저는 모두 $M_3$의 고유벡터입니다.
:::
