---
title: 양자 푸리에 변환
title_en: Quantum Fourier Transform
aliases: [QFT, quantum Fourier transform, 이산 푸리에 변환, discrete Fourier transform, 푸리에 행렬]
kind: definition
field: quantum-theory
msc: ["81P68", "42A99"]
level: undergrad
summary: "법 N 의 정수의 레지스터에서 기준 기저의 벡터를 1 의 N 제곱근들이 값인 상태벡터로 보내는 유니터리 사상을 정한다. 역과 거듭제곱, 유한 아벨군의 푸리에 변환과의 관계, 자리를 하나 옮기는 사상을 위상을 곱하는 사상으로 바꾸는 식을 보인다."
requires: [quantum-register, quantum-state-vector, joint-register, pauli-and-hadamard-operators, unitary-map, complex-adjoint-map, integers-modulo-n, roots-of-unity, complex-finite-sum, power-of-a-complex-number, modulus-of-complex-number, periodicity-of-trigonometric-functions, addition-law-of-complex-exponential, fourier-transform-on-finite-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.2절 Phase estimation procedure, Quantum Fourier transform, Definition of the quantum Fourier transform, Unitarity, pp.200–204"
    checked: original
    note: "p.202 의 정의는 이 항목의 정의와 같고, 같은 쪽에 N 이 1 부터 4 까지인 행렬, p.203 에 N = 8 인 행렬이 있다. (1)의 (ii)의 증명은 pp.203–204 처럼 등비합으로 열이 정규직교인 것을 보인다. N = 2 인 행렬이 아다마르 행렬이라는 것((3))은 p.203 에 있다. 예시 'N = 4 인 경우'의 표는 p.202 의 행렬과 같다."
  - ref: de-wolf-quantum-computing
    loc: "4.1절 The classical discrete Fourier transform, p.29; 4.4절 The quantum Fourier transform, pp.31–32; 4장 연습문제 5, 6, pp.35–36; 5.3절, pp.39–40"
    checked: original
    note: "p.29 에 행렬 F_N 의 정의와 F_2 = H((3)), 등비합으로 열이 정규직교임을 보이는 유니터리의 증명((1)의 (ii))이 있다. 4.4절은 이 행렬을 양자 연산으로 읽은 것을 양자 푸리에 변환이라 하고, 결과의 성분이 종이에 적히는 것이 아니라 상태벡터의 성분으로만 나온다고 설명한다. 직관의 마지막 문단이 같은 이야기이다. 연습문제 6(p.36)은 F_N² 이 기준 기저를 기준 기저로 보내고 F_N⁴ = I 라는 것을 묻는다. (2)가 그 답이다. 연습문제 5(pp.35–36)는 같은 간격으로 놓인 성분만 있는 벡터의 푸리에 변환을 묻고, pp.39–40 은 간격이 레지스터의 크기를 나눌 때 시작하는 자리가 위상으로만 남는 것을 계산한다. 예시 '간격이 3 인 두 값'과 (6)의 마지막 문장이 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, $e_x$, 작용소와 그 성분, 줄임 $ST$, $\mathsf{I}$, 전단사가 주는 $U_\theta$, 정규직교 기저 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터와 기준 측정의 확률 $m_\psi$는 [[quantum-state-vector|상태벡터와 전역 위상]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 것이다. $\mathbb{Z}_N$과 동치류 $[j]$는 [[integers-modulo-n|법 n의 정수]], $\omega_N = \exp(2\pi i/N)$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다.

$N$이 자연수라 하자. 레지스터 $\mathbb{Z}_N$에서 정수 $j$에 대한 $e_{[j]}$를 $e_j$로 줄여 쓴다. $e_j = e_k$인 것은 정확히 $N \mid j - k$일 때이고, $e_0, e_1, \dots, e_{N-1}$이 기준 기저이다. $N = 2$이면 큐비트의 $e_0$, $e_1$과 같다.

**양자 푸리에 변환.** 모든 정수 $j$에서
$$
\mathsf{F}_Ne_j = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega_N^{jk}\, e_k
$$
인 $\mathsf{F}_N \in L(\mathbb{C}^{\mathbb{Z}_N}, \mathbb{C}^{\mathbb{Z}_N})$이 정확히 하나 있다. 이것을 $\mathbb{Z}_N$의 **양자 푸리에 변환**(quantum Fourier transform)이라 한다.

다음이 성립한다. 아래에서 $j$, $k$는 정수이고 $\psi \in \mathbb{C}^{\mathbb{Z}_N}$이다.

1. (성분과 역)
   - (i) $\mathsf{F}_N$의 $([k], [j])$ 성분은 $\tfrac{1}{\sqrt{N}}\omega_N^{jk}$이고, 그 절댓값은 $\tfrac{1}{\sqrt{N}}$이다.
   - (ii) $\mathsf{F}_N$은 유니터리 사상이고 $\mathsf{F}_N^{-1} = \mathsf{F}_N^*$이며
     $$
     \mathsf{F}_N^*e_j = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega_N^{-jk}\, e_k
     $$
     이다.
2. (거듭제곱) $\mathsf{F}_N^2e_j = e_{-j}$이다. 따라서 $\mathsf{F}_N^4 = \mathsf{I}$이고 $\mathsf{F}_N^* = \mathsf{F}_N^3$이다. $\mathsf{F}_N^2 = \mathsf{I}$인 것은 정확히 $N \le 2$일 때이다.
3. (작은 $N$) $\mathsf{F}_1 = \mathsf{I}$이고 $\mathsf{F}_2 = \mathsf{H}$이다.
4. (함수의 푸리에 변환과의 관계) $\widehat{\psi}$와 $\lambda_r$가 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (6)의 것이면
   $$
   \begin{aligned}
   (\mathsf{F}_N\psi)([k]) &= \tfrac{1}{\sqrt{N}}\, \widehat{\psi}(\lambda_{-k}), \\
   (\mathsf{F}_N^*\psi)([k]) &= \tfrac{1}{\sqrt{N}}\, \widehat{\psi}(\lambda_k)
   \end{aligned}
   $$
   이다.
5. (옮기기와 위상) 전단사 $\tau : \mathbb{Z}_N \to \mathbb{Z}_N$을 $\tau([j]) = [j + 1]$로 두면 $U_\tau e_j = e_{j+1}$이다. 모든 $j$에서 $De_j = \omega_N^je_j$인 유니터리 사상 $D \in L(\mathbb{C}^{\mathbb{Z}_N}, \mathbb{C}^{\mathbb{Z}_N})$를 두면
   $$
   \begin{aligned}
   \mathsf{F}_NU_\tau &= D\,\mathsf{F}_N, \\
   \mathsf{F}_ND &= U_\tau^*\,\mathsf{F}_N
   \end{aligned}
   $$
   이다.
6. (재기) $\psi$가 $\mathbb{Z}_N$의 상태벡터이면 $\mathsf{F}_N\psi$의 기준 측정에서 결과 $[k]$의 확률은
   $$
   m_{\mathsf{F}_N\psi}([k]) = \frac{1}{N} \Bigl| \sum_{j=0}^{N-1} \omega_N^{jk}\, \psi([j]) \Bigr|^2
   $$
   이다. $\psi$를 $U_\tau\psi$로 바꾸어도 이 확률은 바뀌지 않는다.
:::

:::english
Registers, $e_x$, operators and $U_\theta$ are as in the entry on registers, $\omega_N = \exp(2\pi i/N)$ as in the entry on roots of unity. Let $N$ be a positive integer. In the register $\mathbb{Z}_N$ we write $e_j$ for $e_{[j]}$; thus $e_j = e_k$ if and only if $N \mid j - k$.

**Quantum Fourier transform.** There is exactly one operator $\mathsf{F}_N$ on $\mathbb{C}^{\mathbb{Z}_N}$ with $\mathsf{F}_Ne_j = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega_N^{jk} e_k$ for all integers $j$. It is the **quantum Fourier transform** of $\mathbb{Z}_N$.

Let $j$, $k$ be integers and $\psi \in \mathbb{C}^{\mathbb{Z}_N}$.

1. (Entries and inverse)
   - (i) The $([k], [j])$ entry of $\mathsf{F}_N$ is $\tfrac{1}{\sqrt{N}}\omega_N^{jk}$, of modulus $\tfrac{1}{\sqrt{N}}$.
   - (ii) $\mathsf{F}_N$ is unitary, $\mathsf{F}_N^{-1} = \mathsf{F}_N^*$, and $\mathsf{F}_N^*e_j = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega_N^{-jk} e_k$.
2. (Powers) $\mathsf{F}_N^2e_j = e_{-j}$. Hence $\mathsf{F}_N^4 = \mathsf{I}$ and $\mathsf{F}_N^* = \mathsf{F}_N^3$. We have $\mathsf{F}_N^2 = \mathsf{I}$ if and only if $N \le 2$.
3. (Small $N$) $\mathsf{F}_1 = \mathsf{I}$ and $\mathsf{F}_2 = \mathsf{H}$.
4. (Fourier transform of functions) With $\widehat{\psi}$ and $\lambda_r$ as in part (6) of the entry on the Fourier transform on a finite abelian group, $(\mathsf{F}_N\psi)([k]) = \tfrac{1}{\sqrt{N}}\widehat{\psi}(\lambda_{-k})$ and $(\mathsf{F}_N^*\psi)([k]) = \tfrac{1}{\sqrt{N}}\widehat{\psi}(\lambda_k)$.
5. (Shifts and phases) Let $\tau([j]) = [j + 1]$, so that $U_\tau e_j = e_{j+1}$, and let $D$ be the unitary operator with $De_j = \omega_N^je_j$. Then $\mathsf{F}_NU_\tau = D\,\mathsf{F}_N$ and $\mathsf{F}_ND = U_\tau^*\,\mathsf{F}_N$.
6. (Measurement) If $\psi$ is a state vector of $\mathbb{Z}_N$, then in the standard basis measurement of $\mathsf{F}_N\psi$ the outcome $[k]$ has probability $\frac{1}{N} \bigl| \sum_{j=0}^{N-1} \omega_N^{jk} \psi([j]) \bigr|^2$. This probability is unchanged when $\psi$ is replaced by $U_\tau\psi$.
:::

## 직관

원 위에 바늘이 하나 있는 시계를 $N$개 늘어놓고 $0$번부터 $N - 1$번까지 번호를 붙입시다. $\mathsf{F}_Ne_j$의 $k$번 시계는 바늘이 $\tfrac{jk}{N}$바퀴 돌아간 곳을 가리킵니다. $j = 0$이면 모든 바늘이 나란하고, $j = 1$이면 옆 시계로 갈 때마다 $\tfrac{1}{N}$바퀴씩 더 돌아 있습니다. 바늘의 길이는 어느 시계에서나 $\tfrac{1}{\sqrt{N}}$입니다.

그래서 $\mathsf{F}_Ne_j$를 그대로 기준 측정으로 재면 $j$가 무엇이든 모든 결과의 확률이 $\tfrac{1}{N}$이고, $j$에 관해 알 수 있는 것이 없습니다. $j$는 시계에서 시계로 갈 때 바늘이 도는 빠르기에 들어 있습니다. $\mathsf{F}_N^*$를 쓴 뒤에 재면 그 빠르기가 결과로 나옵니다.

(5)는 자리를 옮기는 일과 위상을 곱하는 일이 $\mathsf{F}_N$을 지나며 서로 바뀐다는 뜻입니다. 위상만 곱해서는 기준 측정의 확률이 바뀌지 않으므로, $\psi$를 한 칸 옮긴 것은 $\mathsf{F}_N$ 뒤의 측정에서 보이지 않습니다. 값이 일정한 간격으로 놓인 상태벡터에서 어디서 시작하는지는 지워지고 간격에 관한 것만 남는 까닭입니다.

$\mathsf{F}_N$은 함수의 푸리에 변환을 계산해 값의 목록으로 돌려주는 장치가 아닙니다. (4)의 값들은 상태벡터의 성분이 될 뿐이고, 재면 (6)의 확률에 따라 번호 하나가 나옵니다.

## 증명

:::idea
$\mathsf{F}_Ne_j$들의 내적은 $1$의 $N$제곱근 하나의 거듭제곱을 $N$개 더한 등비합이고, 그 근이 $1$이 아니면 합이 $0$이다.
:::

:::hint
$\omega = \omega_N^{a}$로 두고 $\sum_{k=0}^{N-1} \omega^k$를 $\omega = 1$일 때와 아닐 때로 나누어 계산해 봅시다. $\omega^N$은 언제나 $1$입니다.
:::

:::proof
$\omega = \omega_N$으로 쓴다. 1 의 거듭제곱근의 (2)에 의해 모든 정수 $a$에서 $\omega^a = \exp(2\pi ia/N)$이고, 같은 항목의 (1)에 의해 $\omega^a = \omega^b$인 것은 정확히 $N \mid a - b$일 때이다. 먼저 정수 $a$에 대하여 다음을 보인다. 이것을 **(등비합)** 이라 한다.
$$
\sum_{k=0}^{N-1} \omega^{ak} = \begin{cases} N & (N \mid a) \\ 0 & (N \nmid a) \end{cases}
$$
$\omega^{ak} = (\omega^a)^k$이다([[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)). $N \mid a$이면 $\omega^a = 1$이므로 합은 $N$이다. $N \nmid a$이면 $\omega^a \ne 1$이고 $(\omega^a)^N = \omega^{aN} = 1$이므로 [[complex-finite-sum|복소수의 유한 합]]의 (9)에 의해 합은 $0$이다.

**정의.** $[j] = [j']$이고 $[k] = [k']$이면 $N \mid jk - j'k'$이므로 $\omega^{jk} = \omega^{j'k'}$이다. 따라서 $([k], [j])$에서의 값이 $\tfrac{1}{\sqrt{N}}\omega^{jk}$인 함수가 정해지고, 레지스터와 상태공간의 (2)의 (ii)에 의해 이것을 성분으로 갖는 작용소가 정확히 하나 있다. 이것이 $\mathsf{F}_N$이다.

**(1)** (i) 앞부분은 위에서 보았다. $|\omega^{jk}| = |\exp(2\pi ijk/N)| = 1$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)).

(ii) $\overline{\omega^a} = \omega^{-a}$이므로(같은 (5)) 정수 $j$, $j'$에 대하여
$$
\begin{aligned}
&\sum_{k=0}^{N-1} \overline{\mathsf{F}_N([k], [j])}\, \mathsf{F}_N([k], [j']) \\
&\quad = \frac{1}{N} \sum_{k=0}^{N-1} \omega^{(j' - j)k}
\end{aligned}
$$
이고, (등비합)에 의해 이것은 $[j] = [j']$이면 $1$, 아니면 $0$이다. 레지스터와 상태공간의 (3)의 (i)에 의해 $\mathsf{F}_N$은 유니터리 사상이고, 같은 (3)의 (ii)에 의해 $\mathsf{F}_N^{-1} = \mathsf{F}_N^*$이다. $\mathsf{F}_N^*$의 $([k], [j])$ 성분은 $\overline{\mathsf{F}_N([j], [k])} = \tfrac{1}{\sqrt{N}}\omega^{-jk}$이다(그 항목의 (2)의 (iv)).

**(2)** $\mathsf{F}_N$을 두 번 쓰면
$$
\begin{aligned}
\mathsf{F}_N^2e_j &= \frac{1}{N} \sum_{k=0}^{N-1} \omega^{jk} \sum_{l=0}^{N-1} \omega^{kl}\, e_l \\
&= \sum_{l=0}^{N-1} \Bigl( \frac{1}{N} \sum_{k=0}^{N-1} \omega^{(j + l)k} \Bigr) e_l
\end{aligned}
$$
이다. (등비합)에 의해 괄호 안은 $N \mid j + l$, 곧 $[l] = [-j]$일 때 $1$이고 아니면 $0$이다. 따라서 $\mathsf{F}_N^2e_j = e_{-j}$이고 $\mathsf{F}_N^4e_j = e_j$이다. $\mathsf{F}_N^4 = \mathsf{I}$의 양쪽에 $\mathsf{F}_N^{-1} = \mathsf{F}_N^*$를 합성하면 $\mathsf{F}_N^3 = \mathsf{F}_N^*$이다. $\mathsf{F}_N^2 = \mathsf{I}$인 것은 모든 정수 $j$에서 $N \mid 2j$라는 것이고, $j = 1$을 넣으면 $N \mid 2$, 곧 $N \le 2$이다. 거꾸로 $N \le 2$이면 $N \mid 2$이므로 모든 $j$에서 $N \mid 2j$이다.

**(3)** $\omega_1 = 1$이므로 $\mathsf{F}_1e_0 = e_0$이다. $\omega_2 = \exp(i\pi) = -1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $\mathsf{F}_2e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이고 $\mathsf{F}_2e_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이다. 이것은 $\mathsf{H}$의 값이다.

**(4)** 레지스터와 상태공간의 (2)의 (i)에 의해 $(\mathsf{F}_N\psi)([k]) = \tfrac{1}{\sqrt{N}}\sum_{j=0}^{N-1} \omega^{jk}\psi([j])$이고 $(\mathsf{F}_N^*\psi)([k]) = \tfrac{1}{\sqrt{N}}\sum_{j=0}^{N-1} \omega^{-jk}\psi([j])$이다. 유한 아벨군 위의 푸리에 변환의 (6)의 식 $\widehat{\psi}(\lambda_r) = \sum_{j=0}^{N-1} \psi([j])\,\omega^{-rj}$에 $r = -k$와 $r = k$를 넣으면 된다.

**(5)** $\tau$는 $[j]$를 $[j - 1]$로 보내는 함수를 역함수로 가지므로 전단사이다. $j$가 $[j]$ 안에서 바뀌어도 $\omega^j$는 같으므로 $D$가 정해지고, $(\omega^je_j)_{[j] \in \mathbb{Z}_N}$은 정규직교 족이므로 $D$는 유니터리 사상이다(레지스터와 상태공간의 (3)의 (i)). 모든 $j$에서
$$
\begin{aligned}
\mathsf{F}_NU_\tau e_j &= \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega^{jk}\omega^ke_k \\
&= D\,\mathsf{F}_Ne_j, \\
\mathsf{F}_NDe_j &= \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} \omega^{j(k + 1)}e_k
\end{aligned}
$$
이다. 둘째 식의 오른쪽을 $U_\tau$로 보내면 $\tfrac{1}{\sqrt{N}}\sum_{k=0}^{N-1} \omega^{j(k+1)}e_{k+1}$이고, $k + 1$도 법 $N$의 동치류를 한 번씩 지나므로 이것은 $\mathsf{F}_Ne_j$이다. 곧 $U_\tau\mathsf{F}_ND = \mathsf{F}_N$이고, $U_\tau^{-1} = U_\tau^*$이므로(레지스터와 상태공간의 (4)) 둘째 식이 나온다.

**(6)** 첫 식은 상태벡터와 전역 위상의 정의 $m_\chi(x) = |\chi(x)|^2$에 (4)의 증명의 첫 식을 넣은 것이다. (5)에 의해 $(\mathsf{F}_NU_\tau\psi)([k]) = \omega^k(\mathsf{F}_N\psi)([k])$이고 $|\omega^k| = 1$이므로 두 확률은 같다([[modulus-of-complex-number|복소수의 절댓값]]의 (3)).
:::

## 예시와 반례

:::example[N = 4 인 경우]
$\omega_4 = i$이므로 $\mathsf{F}_4$의 $([k], [j])$ 성분을 $k$행 $j$열에 적으면 다음과 같습니다.
$$
\mathsf{F}_4 : \frac{1}{2} \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & i & -1 & -i \\ 1 & -1 & 1 & -1 \\ 1 & -i & -1 & i \end{pmatrix}
$$
$\mathsf{F}_4^2$은 $e_0$과 $e_2$를 그대로 두고 $e_1$과 $e_3$을 맞바꿉니다. $[-2] = [2]$이고 $[-1] = [3]$이기 때문입니다.
:::

:::example[간격이 3 인 두 값]
$N = 6$이고 $\psi = \tfrac{1}{\sqrt{2}}(e_0 + e_3)$이라 합시다. $\omega_6^{3k} = (-1)^k$이므로 (6)에 의해 $\mathsf{F}_6\psi$를 잴 때 결과 $[k]$의 확률은 $\tfrac{1}{12}|1 + (-1)^k|^2$입니다. 곧 $k = 0, 2, 4$이면 $\tfrac{1}{3}$이고 $k = 1, 3, 5$이면 $0$입니다. 한 칸 옮긴 $\tfrac{1}{\sqrt{2}}(e_1 + e_4)$와 두 칸 옮긴 $\tfrac{1}{\sqrt{2}}(e_2 + e_5)$에서도 확률이 같습니다. $\mathsf{F}_6$을 쓰지 않고 재면 세 상태벡터는 나오는 결과가 서로 겹치지 않습니다.
:::

:::counterexample[N = 3 에서는 두 번 써도 돌아오지 않는다]
$\mathsf{F}_2 = \mathsf{H}$는 두 번 쓰면 $\mathsf{I}$입니다. $N = 3$에서는 그렇지 않습니다. (2)에 의해 $\mathsf{F}_3^2e_1 = e_{-1} = e_2$이므로 $\mathsf{F}_3$은 자기 자신의 역이 아닙니다. 되돌리려면 $\mathsf{F}_3^*$를 써야 합니다.
:::

:::counterexample[위상은 F 뒤의 확률을 바꿀 수 있다]
(6)에서 $U_\tau$는 확률을 바꾸지 않았습니다. $D$는 다릅니다. $\psi = \tfrac{1}{2}(e_0 + e_1 + e_2 + e_3)$이면 $\mathsf{F}_4\psi = \mathsf{F}_4^2e_0 = e_0$이고, (5)에 의해 $\mathsf{F}_4D\psi = U_\tau^*e_0 = e_{-1} = e_3$입니다. $\psi$와 $D\psi$는 그대로 재면 네 결과의 확률이 모두 $\tfrac{1}{4}$이지만, $\mathsf{F}_4$를 쓴 뒤에 재면 서로 다른 결과가 확실하게 나옵니다.
:::

## 확인 질문

:::check[$\mathsf{F}_5^2(e_2 + e_4)$는 무엇일까요?]
(2)에 의해 $e_{-2} + e_{-4} = e_3 + e_1$입니다.
:::

:::check[$\mathbb{Z}_N$의 상태벡터 $\psi$에서 $\mathsf{F}_N\psi$를 잴 때 결과 $[0]$의 확률이 $1$이라면 $\psi$는 무엇일까요?]
$\mathsf{F}_N\psi$와 $e_0$이 전역 위상만 다르므로(상태벡터와 전역 위상의 (3)의 (v)) 절댓값이 $1$인 복소수 $c$가 있어 $\psi = c\,\mathsf{F}_N^*e_0 = \tfrac{c}{\sqrt{N}}(e_0 + \dots + e_{N-1})$입니다.
:::
