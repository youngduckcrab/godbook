---
title: 감마함수의 연장과 극
title_en: The Extension of the Gamma Function and Its Poles
aliases: [감마함수의 연장, 감마함수의 극과 유수, "extended gamma function", "poles and residues of the gamma function"]
kind: theorem
field: complex-analysis
msc: ["33B15", "30B40"]
level: undergrad
summary: "0 이하의 정수를 뺀 복소평면에서 감마함수를 정함수 𝖦 의 역수로 정한다. 오른쪽 반평면에서는 적분으로 정한 감마함수와 같고, 정칙이며 0 이 되지 않는다. 그런 정칙 연장은 하나뿐이다. 점화식과 극한식이 그대로 성립하고, −n 은 단순극이며 유수는 (−1)ⁿ/n! 이다. 음의 반정수에서의 값도 구한다."
requires: [complex-number, complex-field, complex-conjugate, complex-power-of-a-positive-real, right-half-plane, zero-derivative-on-a-region, complex-derivative, complex-gamma-function, gamma-limit-product, zeros-of-reciprocal-gamma, reciprocal-of-gamma-function, complex-factor-theorem, factorial-from-zero, isolated-singularity, pole-and-its-order, residue, complex-derivative-rules, union-of-connected-sets, limit-laws-for-complex-sequences, zeros-of-holomorphic-functions, computing-residues, identity-theorem, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처는 감마함수를 모든 s ∈ ℂ 에서 극한 lim n^s n!/(s(s + 1)⋯(s + n)) 으로 정할 수 있다고 하고, 0 과 음의 정수에서 단순극을 가지며 s = −n 에서의 유수가 (−1)^n/n! 이라고 적는다. (1)의 (iii)과 (3)이 그것에 대응한다. 출처는 증명을 자세히 적지 않는다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.Gamma 의 정의 (Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean:247–250, 286–288), Gamma_add_one (Basic.lean:310–317), Gamma_eq_integral (Basic.lean:319–320), Gamma_neg_nat_eq_zero (Basic.lean:343–354), Gamma_conj (Basic.lean:356–368), differentiableAt_Gamma (Mathlib/Analysis/SpecialFunctions/Gamma/Deriv.lean:72–86), tendsto_self_mul_Gamma_nhds_zero (Deriv.lean:97–101), Gamma_add_nat_div_Gamma_eq (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:473–483), Gammaℝ_eq_zero_iff 와 Gammaℝ_residue_zero (Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean:80–81, 129–142)"
    checked: original
    note: "출처는 감마함수를 Γ(s + 1)/s 를 되풀이해 왼쪽으로 넓히는 재귀로 정의하고, 0 과 음의 정수에서는 값을 0 으로 약속한다. 이 항목은 1/𝖦(s) 로 한 번에 정하고 그 점들에서는 정의하지 않는다. Gamma_eq_integral, differentiableAt_Gamma, Gamma_add_one, Gamma_conj 가 차례로 (1)의 (i)과 (ii), (2)의 (i)과 (iii)에 대응한다. tendsto_self_mul_Gamma_nhds_zero 는 s → 0 일 때 sΓ(s) → 1 이라는 것으로 (3)의 n = 0 인 경우이고, 예시 '$0$ 둘레에서 $\\Gamma(s)$와 $1/s$'가 말하는 극한이다. Gamma_add_nat_div_Gamma_eq 는 Γ(z + n)/Γ(z) 를 z(z + 1)⋯(z + n − 1) 로 적은 것으로 (2)의 (ii)에 대응한다. 확인 질문 '$\\Gamma(s/2)$의 극과 유수'는 출처가 Gammaℝ(s) = π^(−s/2) Γ(s/2) 에 대해 적는 것과 같은 대상이다. 출처는 약속한 값이 0 이 되는 점이 −2n 들이라는 것과 s → 0 일 때 s·Gammaℝ(s) → 2 를 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수인 복소수, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $\mathbb{H}_0$ 위의 $\Gamma$는 [[complex-gamma-function|복소 감마함수]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. $k$번째 항이 $s + k - 1$인 열의 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]], 계승은 [[factorial-from-zero|0부터의 계승]]의 것이고, 고립 특이점은 [[isolated-singularity|고립 특이점]], 극과 단순극은 [[pole-and-its-order|극과 극의 위수]], 유수 $\operatorname{Res}$는 [[residue|유수]]의 것이다.

이 항목에서 $P$는 $0, -1, -2, \dots$를 뺀 복소평면이다. 곧
$$
\begin{aligned}
P = \{&s \in \mathbb{C} : 0 \text{ 이상인 모든} \\
&\text{정수 } n \text{에서 } s \ne -n\}
\end{aligned}
$$
이다. [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해 $s \in P$인 것은 정확히 $\mathsf{G}(s) \ne 0$일 때이다.

**감마함수의 연장.** $s \in P$에 대하여
$$
\Gamma(s) = \frac{1}{\mathsf{G}(s)}
$$
로 정한다. $\mathbb{H}_0 \subseteq P$이고, $\mathbb{H}_0$의 점에서 이 값은 아래 (1)의 (i)에 의해 적분으로 정한 $\Gamma(s)$와 같으므로 같은 기호를 쓴다. $s \notin P$이면 $\Gamma(s)$를 정의하지 않는다.

다음이 성립한다.

1. (**정칙 연장**)
   - (i) $s \in \mathbb{H}_0$이면 $1/\mathsf{G}(s)$는 [[complex-gamma-function|복소 감마함수]]의 $\Gamma(s)$와 같다.
   - (ii) $P$는 영역이고 $\Gamma : P \to \mathbb{C}$는 정칙함수이다. $P$의 모든 $s$에서 $\Gamma(s) \ne 0$이고 $\Gamma(s)\,\mathsf{G}(s) = 1$이다.
   - (iii) (극한식) $s \in P$이면
     $$
     \begin{aligned}
     &\Gamma(s) \\
     &\ = \lim_{n \to \infty} \frac{n!\,n^s}{s(s + 1) \cdots (s + n)}
     \end{aligned}
     $$
     이다.
2. (**관계식**) $s \in P$라 하자.
   - (i) $s + 1 \in P$이고 $\Gamma(s + 1) = s\,\Gamma(s)$이다.
   - (ii) $0$ 이상인 모든 정수 $N$에서 $s + N \in P$이고
     $$
     \begin{aligned}
     &\Gamma(s + N) \\
     &\ = s(s + 1) \cdots (s + N - 1) \\
     &\qquad \cdot \Gamma(s)
     \end{aligned}
     $$
     이다.
   - (iii) $\overline{s} \in P$이고 $\overline{\Gamma(s)} = \Gamma(\overline{s})$이다. 특히 $s$가 실수인 복소수이면 $\Gamma(s)$도 실수인 복소수이다.
3. (**극과 유수**) $n$이 $0$ 이상인 정수이면 $-n$은 $\Gamma$의 고립 특이점이고 단순극이며
   $$
   \operatorname{Res}(\Gamma, -n) = \frac{(-1)^n}{n!}
   $$
   이다.
4. (유일성) $F : P \to \mathbb{C}$가 정칙함수이고 $\mathbb{H}_0$의 모든 $s$에서 $F(s) = \Gamma(s)$이면, $P$의 모든 $s$에서 $F(s) = \Gamma(s)$이다.
5. (음의 반정수에서의 값) $0$ 이상인 모든 정수 $k$에서
   $$
   \Gamma\Bigl(\frac{1}{2} - k\Bigr) = \frac{(-4)^k\,k!\,\sqrt{\pi}}{(2k)!}
   $$
   이다. 특히 $\Gamma(-1/2) = -2\sqrt{\pi}$이고 $\Gamma(-3/2) = 4\sqrt{\pi}/3$이다.
:::

:::english
Complex numbers and $\operatorname{Re}$, $\operatorname{Im}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, complex numbers that are real and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on the complex conjugate, complex powers of positive numbers those of the entry on complex powers of a positive real, $\mathbb{H}_0$ that of the entry on right half-planes, regions those of the entry on regions and functions with derivative $0$, and holomorphic functions those of the entry on the complex derivative. $\Gamma$ on $\mathbb{H}_0$ is that of the entry on the complex gamma function, and the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function. The product of the list whose $k$th term is $s + k - 1$ is that of the entry on the complex factor theorem and factorization, factorials are those of the entry on factorials from zero, isolated singularities those of the entry on them, poles and simple poles those of the entry on poles and their orders, and the residue $\operatorname{Res}$ that of the entry on residues.

In this entry $P$ is the complex plane without $0, -1, -2, \dots$, that is,
$$
\begin{aligned}
P = \{&s \in \mathbb{C} : s \ne -n \text{ for every} \\
&\text{integer } n \text{ at least } 0\} .
\end{aligned}
$$
By (1)(i) of the entry on the zeros of the reciprocal of the gamma function, $s \in P$ exactly when $\mathsf{G}(s) \ne 0$.

**The extension of the gamma function.** For $s \in P$ we put
$$
\Gamma(s) = \frac{1}{\mathsf{G}(s)} .
$$
We have $\mathbb{H}_0 \subseteq P$, and at points of $\mathbb{H}_0$ this value equals the $\Gamma(s)$ defined by the integral, by (1)(i) below, so the same symbol is used. If $s \notin P$, $\Gamma(s)$ is not defined.

The following hold.

1. (Holomorphic extension)
   - (i) If $s \in \mathbb{H}_0$, then $1/\mathsf{G}(s)$ equals the $\Gamma(s)$ of the entry on the complex gamma function.
   - (ii) $P$ is a region, and $\Gamma : P \to \mathbb{C}$ is holomorphic. For every $s$ in $P$, $\Gamma(s) \ne 0$ and $\Gamma(s)\,\mathsf{G}(s) = 1$.
   - (iii) (Limit formula) If $s \in P$, then
     $$
     \begin{aligned}
     &\Gamma(s) \\
     &\ = \lim_{n \to \infty} \frac{n!\,n^s}{s(s + 1) \cdots (s + n)} .
     \end{aligned}
     $$
2. (Relations) Let $s \in P$.
   - (i) $s + 1 \in P$ and $\Gamma(s + 1) = s\,\Gamma(s)$.
   - (ii) For every integer $N$ at least $0$, $s + N \in P$ and
     $$
     \begin{aligned}
     &\Gamma(s + N) \\
     &\ = s(s + 1) \cdots (s + N - 1) \\
     &\qquad \cdot \Gamma(s) .
     \end{aligned}
     $$
   - (iii) $\overline{s} \in P$ and $\overline{\Gamma(s)} = \Gamma(\overline{s})$. In particular, if $s$ is a complex number that is real, so is $\Gamma(s)$.
3. (Poles and residues) If $n$ is an integer at least $0$, then $-n$ is an isolated singularity of $\Gamma$ and a simple pole, and
   $$
   \operatorname{Res}(\Gamma, -n) = \frac{(-1)^n}{n!} .
   $$
4. (Uniqueness) If $F : P \to \mathbb{C}$ is holomorphic and $F(s) = \Gamma(s)$ for every $s$ in $\mathbb{H}_0$, then $F(s) = \Gamma(s)$ for every $s$ in $P$.
5. (Values at negative half-integers) For every integer $k$ at least $0$,
   $$
   \Gamma\Bigl(\frac{1}{2} - k\Bigr) = \frac{(-4)^k\,k!\,\sqrt{\pi}}{(2k)!} .
   $$
   In particular $\Gamma(-1/2) = -2\sqrt{\pi}$ and $\Gamma(-3/2) = 4\sqrt{\pi}/3$.
:::

## 직관

적분 $\int_0^\infty t^{s-1}\exp(-t)\,dt$는 $\operatorname{Re} s > 0$에서만 수렴합니다. 그러나 점화식 $\Gamma(s + 1) = s\,\Gamma(s)$를 $\Gamma(s) = \Gamma(s + 1)/s$로 뒤집어 읽으면 $\operatorname{Re} s > -1$이고 $s \ne 0$인 곳의 값을 정할 수 있습니다. 이것을 되풀이하면 $0, -1, -2, \dots$를 뺀 모든 곳에 이릅니다. $s$로 나누는 일이 한 칸마다 한 번씩 생기고, 그것이 $0$ 이하의 정수마다 극을 만듭니다.

여기서는 칸마다 넓히는 대신 이미 만들어 둔 정함수 $\mathsf{G}$를 씁니다. 오른쪽 반평면에서 $\Gamma(s) = 1/\mathsf{G}(s)$이고 $\mathsf{G}$는 $\mathbb{C}$ 전체에서 정칙이니, $1/\mathsf{G}(s)$가 뜻을 갖는 모든 곳에서 그것을 $\Gamma(s)$로 부르면 됩니다. 뜻이 없는 곳은 $\mathsf{G}$의 영점 $0, -1, -2, \dots$뿐입니다. 영점이 모두 중복도 $1$이므로 역수의 극도 모두 단순극이고, 유수는 $\mathsf{G}$의 미분계수의 역수입니다.

이렇게 정한 것이 자의적이지 않다는 것이 (4)입니다. $P$는 이어진 한 덩어리이므로, $\mathbb{H}_0$에서 $\Gamma$와 같은 정칙함수는 $P$ 전체에서 $1/\mathsf{G}$와 같을 수밖에 없습니다.

## 증명

:::idea
$P$는 $\mathsf{G} \ne 0$인 점의 집합이므로 열린집합이고 $1/\mathsf{G}$는 거기서 정칙이다. $P$가 연결인 것은 실수축 위쪽과 아래쪽의 두 조각이 각각 $i$와 $-i$에서 선분으로 이어진다는 것으로 보인다. 관계식과 극한식은 $\mathsf{G}$의 것을 뒤집은 것이고, 극과 유수는 $\mathsf{G}$의 단순 영점에서 나온다.
:::

:::hint
$\operatorname{Im} z \ge 0$인 $P$의 점 $z$와 $i$를 잇는 선분에서, $z$ 말고 실수축 위에 있는 점이 있는가?
:::

:::hint
$-n$의 둘레에서 $\Gamma = 1/\mathsf{G}$이고 $\mathsf{G}(-n) = 0$, $\mathsf{G}'(-n) = (-1)^n\,n!$이다.
:::

:::hint
(5)는 $\Gamma(s) = \Gamma(s + 1)/s$를 $s = \frac{1}{2} - (k + 1)$에 쓰는 귀납법이다.
:::

:::proof
**1단계: (1).** (i)은 [[reciprocal-of-gamma-function|감마함수의 역수]]의 (3)이다. 특히 $\mathbb{H}_0$의 점에서 $\mathsf{G}$는 $0$이 아니므로 $\mathbb{H}_0 \subseteq P$이다.

(ii)를 보이자. $P = \{s \in \mathbb{C} : \mathsf{G}(s) \ne 0\}$이고 $\mathsf{G}$는 정함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $P$는 열린집합이고 $\Gamma : P \to \mathbb{C}$는 정칙함수이다. $\Gamma(s)\,\mathsf{G}(s) = 1$이므로 $\Gamma(s) \ne 0$이다.

$P$가 연결임을 보이자. $A = \{s \in P : 0 \le \operatorname{Im} s\}$, $B = \{s \in P : \operatorname{Im} s \le 0\}$로 두면 $P = A \cup B$이다. 허수단위 $i$는 $A$에 속한다. $z \in A$이고 $0 \le t \le 1$이라 하고 $w = i + t(z - i)$로 두면 $\operatorname{Im} w = (1 - t) + t\operatorname{Im} z$이다. $t < 1$이면 $\operatorname{Im} w > 0$이므로 $w$는 정수가 아니고 $w \in A$이다. $t = 1$이면 $w = z \in A$이다. 따라서 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i)에 의해 $A$는 $\mathbb{C}$의 연결 부분집합이다. $i$ 대신 $-i$로 같은 논법을 쓰면 $B$도 연결 부분집합이다. $1 \in A \cap B$이므로 [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (2)에 의해 $P$는 연결 부분집합이다. 따라서 $P$는 영역이다.

(iii)을 보이자. $s \in P$이면 모든 자연수 $n$에서 $s$는 $0, -1, \dots, -n$이 아니므로 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (1)의 (ii)에 의해 $\mathsf{G}_n(s) \ne 0$이다. $(\mathsf{G}_n(s))$는 $0$이 아닌 $\mathsf{G}(s)$로 수렴하므로, [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (5)의 (i)에 의해 $(1/\mathsf{G}_n(s))$는 $1/\mathsf{G}(s) = \Gamma(s)$로 수렴한다. $1/\mathsf{G}_n(s) = n!\,n^s/(s(s + 1) \cdots (s + n))$이다.

**2단계: (2).** $s \in P$라 하자. $n$이 $0$ 이상인 정수이고 $s + 1 = -n$이면 $s = -(n + 1)$이 되어 $s \in P$와 어긋난다. 따라서 $s + 1 \in P$이다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)에 의해 $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$이고 양변의 세 수는 모두 $0$이 아니므로, 역수를 잡아 $s$를 곱하면 (i)이다. (i)을 되풀이하면 $s + N \in P$이고, 같은 항목의 (4)의 (ii)에서 $\mathsf{G}(s) \ne 0$, $\mathsf{G}(s + N) \ne 0$이므로 역수를 잡아 (ii)를 얻는다. 같은 항목의 (5)에 의해 $\mathsf{G}(\overline{s}) = \overline{\mathsf{G}(s)} \ne 0$이므로 $\overline{s} \in P$이고, [[complex-conjugate]]의 (2)에 의해 $\Gamma(\overline{s}) = \overline{\Gamma(s)}$이다. $s$가 실수인 복소수이면 $\overline{s} = s$이므로 같은 항목의 (4)에 의해 $\Gamma(s)$도 실수인 복소수이다. 이것이 (iii)이다.

**3단계: (3).** $n$을 $0$ 이상인 정수라 하고 $a = -n$, $U = P \cup \{a\}$로 두자. [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (ii)에 의해 $B(a, 1) \subseteq U$이므로 $U$는 두 열린집합 $P$와 $B(a, 1)$의 합집합이고 열린집합이다. $U - \{a\} = P$이고 $\Gamma$는 $P$에서 정칙이므로 $a$는 $\Gamma$의 고립 특이점이다.

$h = \mathsf{G}|_U$라 하자. $h$는 정칙함수이고 [[complex-derivative|복소 미분]]의 (4)의 (i)과 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (2)에 의해 $h(a) = 0$, $h'(a) = (-1)^n\,n! \ne 0$이다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 $a$는 $h$의 중복도 $1$인 영점이다. $U - \{a\} = P$에서 $h \ne 0$이므로 [[pole-and-its-order|극과 극의 위수]]의 (3)의 (i)에 의해 $\Gamma = 1/h$는 $a$를 위수 $1$인 극으로 갖는다. [[computing-residues|유수의 계산]]의 (4)를 분자가 상수함수 $1$, 분모가 $h$인 경우에 쓰면, 어떤 실수 $r > 0$에서 $B(a, r) - \{a\}$ 위로 제한한 $1/h$의 $a$에서의 유수는 $1/h'(a)$이다. [[residue|유수]]의 (2)의 (i)에 의해 이것이 $\operatorname{Res}(\Gamma, a)$이고, $1/((-1)^n\,n!) = (-1)^n/n!$이다.

**4단계: (4).** $P$는 영역이고 $\mathbb{H}_0$은 공집합이 아닌 열린집합이며 $\mathbb{H}_0 \subseteq P$이므로 [[identity-theorem|일치 정리]]의 (3)에 의해 $F = \Gamma$이다.

**5단계: (5).** $\frac{1}{2} - k$는 정수가 아니므로 $P$에 속한다. $k$에 대한 귀납법을 쓴다. $k = 0$이면 [[complex-gamma-function|복소 감마함수]]의 (2)에 의해 $\Gamma(1/2) = \sqrt{\pi}$이다. $k$에서 성립한다고 하고 $s = \frac{1}{2} - (k + 1) = -\frac{2k + 1}{2}$로 두면 (2)의 (i)에 의해
$$
\begin{aligned}
\Gamma(s) &= \frac{\Gamma(s + 1)}{s} \\
&= -\frac{2}{2k + 1} \cdot \frac{(-4)^k\,k!\,\sqrt{\pi}}{(2k)!}
\end{aligned}
$$
이다. $(2k + 2)! = (2k)!\,(2k + 1)(2k + 2)$이고 $(-4)(k + 1)/(2k + 2) = -2$이므로
$$
\begin{aligned}
&\frac{(-4)^{k+1}\,(k + 1)!\,\sqrt{\pi}}{(2k + 2)!} \\
&\quad = \frac{(-4)^k\,k!\,\sqrt{\pi}}{(2k)!} \cdot \frac{-2}{2k + 1}
\end{aligned}
$$
이고, 두 식이 같다.
:::

## 예시와 반례

:::example[$0$ 둘레에서 $\Gamma(s)$와 $1/s$]
$s \ne 0$이고 $s$가 $0$에 가까우면 $\Gamma(s) = \Gamma(s + 1)/s$입니다. $\Gamma$는 $1$에서 연속이고 $\Gamma(1) = 1$이므로 $s\,\Gamma(s)$는 $s \to 0$일 때 $1$로 수렴합니다. 이 극한이 단순극 $0$에서의 유수 $1$입니다. 실수 $s = 0.01$을 넣으면 $\Gamma(0.01) \approx 99.43$으로 $1/s = 100$에 가깝고, $s = -0.01$이면 $\Gamma(-0.01) \approx -100.59$입니다. 극의 양쪽에서 부호가 다릅니다.

$-1$ 둘레에서는 유수가 $-1$이므로 부호가 바뀌는 방향이 반대입니다. $\Gamma(-0.99) = \Gamma(0.01)/(-0.99) \approx -100.44$이고 $\Gamma(-1.01) = \Gamma(-0.01)/(-1.01) \approx 99.59$입니다.
:::

:::counterexample[점화식과 계승의 값을 함께 만족하는 다른 함수]
(4)는 $\mathbb{H}_0$ 전체에서 같다고 가정합니다. 이것을 "점화식을 만족하고 자연수에서 계승의 값을 갖는다"로 바꾸면 유일하지 않습니다. $P$에서 $F(s) = \Gamma(s)\exp(2\pi i s)$로 정합시다. $F$는 정칙함수입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp(2\pi i(s + 1)) = \exp(2\pi i s)$이므로
$$
\begin{aligned}
F(s + 1) &= s\,\Gamma(s)\exp(2\pi i s) \\
&= s\,F(s)
\end{aligned}
$$
이고, 자연수 $n$에서 $\exp(2\pi i n) = 1$이므로 $F(n) = \Gamma(n) = (n - 1)!$입니다. 그러나 $F(1/2) = \sqrt{\pi}\exp(\pi i) = -\sqrt{\pi}$이므로(같은 항목의 (1)) $F \ne \Gamma$입니다. 자연수 전체의 집합은 $P$의 점을 집적점으로 갖지 않으므로 일치 정리를 쓸 수 없습니다.
:::

## 확인 질문

:::check[$\Gamma(s/2)$의 극과 유수]
$s/2 \in P$인 $s$에서 $F(s) = \Gamma(s/2)$로 정한 함수 $F$의 극을 모두 찾고 그곳에서의 유수를 구하십시오.

**답.** $s/2 = -n$, 곧 $s = -2n$($n$은 $0$ 이상인 정수)이 극입니다. $F(s) = 1/\mathsf{G}(s/2)$이고 분모의 $-2n$에서의 미분계수는 $\frac{1}{2}\,\mathsf{G}'(-n) = (-1)^n\,n!/2$이므로, [[computing-residues|유수의 계산]]의 (4)에 의해 유수는
$$
\frac{2\,(-1)^n}{n!}
$$
입니다. $0$이 아니므로 모두 단순극입니다. $\Gamma$ 자신의 유수의 두 배입니다.
:::

:::check[$\Gamma(-5/2)$의 부호와 값]
$\Gamma(-5/2)$는 양수입니까, 음수입니까? 값을 구하십시오.

**답.** (5)에서 $k = 3$으로 두면
$$
\begin{aligned}
\Gamma\Bigl(-\frac{5}{2}\Bigr) &= \frac{(-4)^3 \cdot 3!\,\sqrt{\pi}}{6!} \\
&= -\frac{8\sqrt{\pi}}{15}
\end{aligned}
$$
로 음수입니다. $\Gamma(-3/2) = 4\sqrt{\pi}/3$을 $-5/2$로 나누어도 같습니다.
:::
