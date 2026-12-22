---
title: 제타 함수의 연장
title_en: Continuation of the Zeta Function
aliases: [리만 제타 함수의 해석적 연속, 넓힌 제타 함수, 제타 함수의 극, analytic continuation of the zeta function, meromorphic continuation]
kind: theorem
field: number-theory
msc: ["11M06", "30B40"]
level: undergrad
summary: "리만 제타 함수를 실수부가 양수이고 1 이 아닌 모든 복소수로 넓힌다. 넓힌 함수는 정칙이고 1 을 위수 1, 유수 1 인 극으로 가지며, 실수부가 1 보다 큰 곳에서 원래의 제타 함수와 같은 정칙함수는 이것뿐이다. 실수부가 1 보다 크지 않은 곳에서 그 값은 급수의 합으로 읽지 않는다."
requires: [regularized-zeta-function, riemann-zeta-function, zeta-times-mobius-series, logarithmic-derivative-of-zeta, right-half-plane, complex-power-of-a-positive-real, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, open-sets-of-a-metric-space, open-ball, star-shaped-open-set, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, identity-theorem, isolated-singularity, pole-and-its-order, residue, computing-residues, complex-series, p-series]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "4절 Theorem 4.1 과 그 증명, pp.7–9"
    checked: original
    note: "출처는 ζ(s) 가 s = 1 의 단순극(유수 1)을 빼고 Re s > 0 으로 해석적으로 연속된다고 진술하고, (2)가 그 내용이다. 출처는 Re s > 2 에서 급수를 바꾸어 (4.2) ζ(s) = 1/(s − 1) + 1 − s∫_1^∞ (x − ⌊x⌋)/x^{s+1} dx 를 얻고 오른쪽의 적분이 Re s > 0 에서 정칙임을 보인다. 이 항목은 이상적분 대신 급수로 정한 𝖹 를 s − 1 로 나눈다. (3)의 (ii)에 의해 두 방법이 주는 함수는 같고, 첫째 확인 질문의 식이 이 (4.2)이다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "8절 Theorem 8.2 의 증명의 끝부분, p.14"
    checked: original
    note: "(7)의 등식 ζ′(s)/ζ(s) = −1/(s − 1) + Z′(s)/Z(s) 가 같은 계산으로 나온다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "4절 Remark 4.5, p.9, Figure 2, p.10"
    checked: original
    note: "역사와 맥락 절의 근거이다. 출처는 ℂ − {1} 로의 연속, 함수 방정식, 자명한 영점과 비자명한 영점, 리만 가설을 증명 없이 소개한다."
  - ref: mathlib4-zeta
    loc: "zeta_eq_tsum_one_div_nat_cpow 앞의 주석, RiemannZeta.lean:204–206; riemannZeta_residue_one, 241–243; differentiableAt_riemannZeta, 137–139; riemannZeta_conj, ZetaAsymp.lean:447–453; log_deriv_riemannZeta_eq_neg_inv_sub_add, 643–645"
    checked: original
    note: "주석은 'when re s ≤ 1 the sum is divergent' 라고 적는다. 이 항목의 (5)는 그 가운데 실수 s 의 경우만 진술하고 증명한다. riemannZeta_residue_one 은 (s − 1)ζ(s) 가 1 에서 1 로 수렴한다는 것이고, riemannZeta_conj 는 (6)에 해당한다. differentiableAt_riemannZeta 는 1 이 아닌 모든 점에서 미분가능하다는 것이고, log_deriv_riemannZeta_eq_neg_inv_sub_add 는 1 가까이에서의 (7)이다. 출처는 s = 1 에도 값을 하나 정해 두지만 이 항목은 1 에서 값을 정하지 않는다."
  - ref: hol-light-prime-number-theorem
    loc: "HOLOMORPHIC_ZETA, pnt.ml:374–376"
    checked: original
    note: "출처는 제타 함수가 1 을 뺀 복소평면에서 정칙이라고 진술한다. 이 항목은 0 < Re s 인 곳만 다룬다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]]의 것이다. 이 항목에서 $\zeta_0 : \mathbb{H}_1 \to \mathbb{C}$는 [[riemann-zeta-function|리만 제타 함수]]가 급수로 정한 함수, 곧 $1 < \operatorname{Re} s$에서 $\zeta_0(s) = \sum_{n=1}^{\infty} n^{-s}$인 함수를 가리킨다. 오른쪽 반평면 $\mathbb{H}_c$는 [[right-half-plane|오른쪽 반평면]], $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다. 극의 위수는 [[pole-and-its-order|극과 극의 위수]], 유수 $\operatorname{Res}$는 [[residue|유수]], 로그 도함수라는 말은 [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 것이다.

**넓힌 제타 함수.** $0 < \operatorname{Re} s$이고 $s \ne 1$인 복소수 $s$에서
$$
\zeta(s) = \frac{\mathsf{Z}(s)}{s - 1}
$$
로 정한 함수 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$를 생각한다. 다음이 성립한다. 아래에서 $s$는 $0 < \operatorname{Re} s$이고 $s \ne 1$인 복소수이다.

1. (넓힌 함수) $1 < \operatorname{Re} s$이면 $\zeta(s) = \zeta_0(s)$이다. 그래서 두 함수를 같은 기호로 쓰고, 넓힌 함수도 리만 제타 함수라 부른다.
2. (**정칙과 극**) $\zeta$는 정칙함수이다. $1$은 $\zeta$의 위수가 $1$인 극이고 $\operatorname{Res}(\zeta, 1) = 1$이다.
3. (**유일성**)
   - (i) $V$가 영역이고 $V \subseteq \mathbb{H}_0 - \{1\}$이며 $V \cap \mathbb{H}_1$이 공집합이 아니라 하자. $h : V \to \mathbb{C}$가 정칙함수이고 $V \cap \mathbb{H}_1$의 모든 점에서 $h = \zeta_0$이면, $V$의 모든 점에서 $h = \zeta$이다.
   - (ii) $h : \mathbb{H}_0 - \{1\} \to \mathbb{C}$가 정칙함수이고 $\mathbb{H}_1$의 모든 점에서 $h = \zeta_0$이면 $h = \zeta$이다.
   - (iii) $H : \mathbb{H}_0 \to \mathbb{C}$가 정칙함수이고 $\mathbb{H}_1$의 모든 점 $w$에서 $H(w) = (w - 1)\,\zeta_0(w)$이면 $H = \mathsf{Z}$이다.
4. (영점) $\zeta(s) = 0$인 것은 정확히 $\mathsf{Z}(s) = 0$일 때이다. $1 < \operatorname{Re} s$이면 $\mathsf{Z}(s) \ne 0$이다.
5. (급수의 합이 아닌 자리) $u$가 $0 < u \le 1$인 실수이면 $n$번째 항이 $n^{-u}$인 급수는 발산한다. 따라서 $0 < u < 1$에서 $\zeta(u)$는 정해져 있지만 $\sum n^{-u}$의 합이 아니다. $\zeta(s)$를 급수 $\sum n^{-s}$의 합으로 읽는 것은 $1 < \operatorname{Re} s$일 때뿐이다.
6. (켤레) $\overline{s}$도 $\mathbb{H}_0 - \{1\}$의 원소이고 $\zeta(\overline{s}) = \overline{\zeta(s)}$이다. 특히 $u$가 $1$이 아닌 양의 실수이면 $\zeta(u)$는 실수인 복소수이다.
7. (로그 도함수) $\mathsf{Z}(s) \ne 0$이면
   $$
   -\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} - \frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)}
   $$
   이다. 특히 $1 < \operatorname{Re} s$인 모든 $s$에서 성립한다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ is that of its own entry. In this entry $\zeta_0 : \mathbb{H}_1 \to \mathbb{C}$ denotes the function defined by the series in the entry on the Riemann zeta function, that is, $\zeta_0(s) = \sum_{n=1}^{\infty} n^{-s}$ for $1 < \operatorname{Re} s$. The right half-planes $\mathbb{H}_c$ and the powers $n^{-s}$ are those of their own entries. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, and conjugates are those of the entries on complex numbers. Open sets are open sets in $(\mathbb{C}, d)$, and regions, holomorphic functions and derivatives are those of their own entries. Orders of poles, residues $\operatorname{Res}$, and the term logarithmic derivative are those of their own entries.

**The extended zeta function.** Consider the function $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ defined by
$$
\zeta(s) = \frac{\mathsf{Z}(s)}{s - 1}
$$
for complex numbers $s$ with $0 < \operatorname{Re} s$ and $s \ne 1$. The following hold. Below, $s$ is a complex number with $0 < \operatorname{Re} s$ and $s \ne 1$.

1. (Extension) If $1 < \operatorname{Re} s$, then $\zeta(s) = \zeta_0(s)$. For this reason the two functions are written with the same symbol, and the extended function is also called the Riemann zeta function.
2. (**Holomorphy and the pole**) $\zeta$ is a holomorphic function. The point $1$ is a pole of $\zeta$ of order $1$, and $\operatorname{Res}(\zeta, 1) = 1$.
3. (**Uniqueness**)
   - (i) Let $V$ be a region with $V \subseteq \mathbb{H}_0 - \{1\}$ such that $V \cap \mathbb{H}_1$ is not empty. If $h : V \to \mathbb{C}$ is a holomorphic function with $h = \zeta_0$ at every point of $V \cap \mathbb{H}_1$, then $h = \zeta$ at every point of $V$.
   - (ii) If $h : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ is a holomorphic function with $h = \zeta_0$ at every point of $\mathbb{H}_1$, then $h = \zeta$.
   - (iii) If $H : \mathbb{H}_0 \to \mathbb{C}$ is a holomorphic function with $H(w) = (w - 1)\,\zeta_0(w)$ at every point $w$ of $\mathbb{H}_1$, then $H = \mathsf{Z}$.
4. (Zeros) $\zeta(s) = 0$ if and only if $\mathsf{Z}(s) = 0$. If $1 < \operatorname{Re} s$, then $\mathsf{Z}(s) \ne 0$.
5. (Where it is not the sum of the series) If $u$ is a real number with $0 < u \le 1$, then the series whose $n$th term is $n^{-u}$ diverges. Hence for $0 < u < 1$ the value $\zeta(u)$ is defined but is not the sum of $\sum n^{-u}$. The value $\zeta(s)$ is read as the sum of the series $\sum n^{-s}$ only when $1 < \operatorname{Re} s$.
6. (Conjugates) $\overline{s}$ is also an element of $\mathbb{H}_0 - \{1\}$, and $\zeta(\overline{s}) = \overline{\zeta(s)}$. In particular, if $u$ is a positive real number other than $1$, then $\zeta(u)$ is a real complex number.
7. (Logarithmic derivative) If $\mathsf{Z}(s) \ne 0$, then
   $$
   -\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} - \frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)}.
   $$
   In particular this holds for every $s$ with $1 < \operatorname{Re} s$.
:::

## 직관

지도의 한쪽 구석만 그려져 있는데, 그 구석의 모양이 나머지 전체의 모양을 정해 버리는 경우를 생각하면 됩니다. 정칙함수가 그렇습니다. 영역 안의 작은 열린집합에서 값을 알면 영역 전체의 값이 하나로 정해집니다. 이것이 [[identity-theorem|일치 정리]]이고, (3)은 그것을 제타 함수에 쓴 것입니다. 그래서 $0 < \operatorname{Re} s$까지 넓히는 식을 어떻게 찾았든, 정칙이기만 하면 결과는 같은 함수입니다.

넓히는 식은 이미 [[regularized-zeta-function|함수 Z]]가 주었습니다. $\mathsf{Z}(s) = (s - 1)\,\zeta(s)$가 $\mathbb{H}_0$ 전체로 넓어졌으므로 $s - 1$로 나누기만 하면 됩니다. 나누는 수가 $0$이 되는 $s = 1$에서만 값을 정할 수 없고, $\mathsf{Z}(1) = 1$이 $0$이 아니므로 그 점은 메워지지 않는 극입니다.

(5)는 기호를 읽는 방법에 관한 경고입니다. 넓힌 뒤의 $\zeta(\tfrac{1}{2})$은 $1 + \tfrac{1}{\sqrt{2}} + \tfrac{1}{\sqrt{3}} + \cdots$의 합이 아닙니다. 그 급수는 발산합니다. $\zeta(\tfrac{1}{2})$은 $\mathsf{Z}(\tfrac{1}{2})$을 $-\tfrac{1}{2}$로 나눈 수입니다.

## 증명

"Z (n)"은 [[regularized-zeta-function|함수 Z]]의, "일치 (n)"은 [[identity-theorem|일치 정리]]의 번호입니다.

:::idea
$\mathsf{Z}$가 $\mathbb{H}_0$에서 정칙이고 $\mathsf{Z}(1) = 1 \ne 0$이라는 것으로 (2)를 얻고, 유일성은 $\mathbb{H}_1$과 만나는 영역마다 일치 정리를 쓴다.
:::

:::hint
(3)의 (ii)에서 $\mathbb{H}_0 - \{1\}$의 허수부가 양수인 부분은 볼록하고 $\mathbb{H}_1$과 만난다. $0$과 $1$ 사이의 실수에는 어떻게 이를 수 있는가?
:::

:::proof
**1의 증명.** $1 < \operatorname{Re} s$이면 Z (3)에 의해 $\mathsf{Z}(s) = (s - 1)\,\zeta_0(s)$이고 $s \ne 1$이다.

**2의 증명.** [[isolated-singularity|고립 특이점]]의 (1)에 의해 $\mathbb{H}_0 - \{1\}$은 열린집합이다. Z (1)에 의해 $\mathsf{Z}$는 정칙함수이고 $s - 1$은 $\mathbb{H}_0 - \{1\}$에서 $0$이 아니므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $\zeta$는 정칙함수이다. $\mathsf{Z}(1) = 1 \ne 0$이므로(Z (2)) [[pole-and-its-order|극과 극의 위수]]의 (1)을 $m = 1$, $g = \mathsf{Z}$로 쓰면 $1$은 위수가 $1$인 극이고, [[computing-residues|유수의 계산]]의 (1)에 의해 $\operatorname{Res}(\zeta, 1) = \mathsf{Z}(1) = 1$이다.

**3의 (i)의 증명.** $V$와 $\mathbb{H}_1$은 열린집합이므로 $U = V \cap \mathbb{H}_1$도 열린집합이고([[open-sets-of-a-metric-space]]의 (3)), 가정에 의해 공집합이 아니다. $h$와 $\zeta|_V$는 영역 $V$ 위의 정칙함수이고 (1)에 의해 $U$에서 같다. 일치 (3)에 의해 $V$에서 같다.

**3의 (ii)의 증명.** 세 집합
$$
\begin{aligned}
D_+ &= \{w \in \mathbb{H}_0 : 0 < \operatorname{Im} w\}, \\
D_- &= \{w \in \mathbb{H}_0 : \operatorname{Im} w < 0\}, \\
D_0 &= \{w \in \mathbb{H}_0 : \operatorname{Re} w < 1\}
\end{aligned}
$$
이 영역임을 먼저 보인다. $w$, $w'$이 복소수이면 $|\operatorname{Re} w' - \operatorname{Re} w|$와 $|\operatorname{Im} w' - \operatorname{Im} w|$는 $|w' - w|$ 이하이다([[modulus-of-complex-number]]의 (6)). 따라서 $w \in D_+$이면 $r = \min\{\operatorname{Re} w, \operatorname{Im} w\} > 0$에 대하여 $B(w, r) \subseteq D_+$이고, $w \in D_-$이면 $r = \min\{\operatorname{Re} w, -\operatorname{Im} w\} > 0$에 대하여 $B(w, r) \subseteq D_-$이며, $w \in D_0$이면 $r = \min\{\operatorname{Re} w, 1 - \operatorname{Re} w\} > 0$에 대하여 $B(w, r) \subseteq D_0$이다. 그러므로 셋은 열린집합이다. $0 \le t \le 1$일 때 $w + t(w' - w)$의 실수부와 허수부는 $(1 - t)\operatorname{Re} w + t \operatorname{Re} w'$, $(1 - t)\operatorname{Im} w + t \operatorname{Im} w'$이다. $t$와 $1 - t$는 $0$ 이상이고 합이 $1$이므로, 두 수가 모두 양수이면 이 값도 양수이고, 모두 음수이면 음수이고, 모두 $1$보다 작으면 $1$보다 작다. 따라서 세 집합은 그 모든 점에 대해 별 모양이고, 공집합이 아니므로 별 모양 열린집합이며, [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 영역이다.

$D_+$, $D_-$는 $1$을 원소로 갖지 않고 각각 $2 + i$, $2 - i$에서 $\mathbb{H}_1$과 만난다. (i)을 $h|_{D_+}$와 $h|_{D_-}$에 쓰면 $D_+ \cup D_-$에서 $h = \zeta$이다. $D_0$도 $1$을 원소로 갖지 않고, $D_0 \cap D_+$는 $\tfrac{1}{2} + i$를 원소로 갖는 열린집합이며 거기에서 $h = \zeta$이다. 일치 (3)을 영역 $D_0$에 쓰면 $D_0$에서 $h = \zeta$이다. 이제 $s \in \mathbb{H}_0 - \{1\}$이라 하자. $\operatorname{Im} s \ne 0$이면 $s \in D_+ \cup D_-$이다. $\operatorname{Im} s = 0$이면 $s$는 $1$이 아닌 양의 실수이므로, $1$보다 작으면 $D_0$의 원소이고 $1$보다 크면 $\mathbb{H}_1$의 원소이다. 앞의 경우는 위에서 보였고, 뒤의 경우는 가정과 (1)에 의해 $h(s) = \zeta_0(s) = \zeta(s)$이다.

**3의 (iii)의 증명.** [[right-half-plane|오른쪽 반평면]]의 (1)에 의해 $\mathbb{H}_0$은 영역이고 $\mathbb{H}_1$은 공집합이 아닌 열린집합이며 $\mathbb{H}_1 \subseteq \mathbb{H}_0$이다. Z (3)에 의해 $\mathbb{H}_1$에서 $H = \mathsf{Z}$이므로 일치 (3)에 의해 $\mathbb{H}_0$에서 $H = \mathsf{Z}$이다.

**4의 증명.** $\mathbb{C}$는 체이므로 $0$이 아닌 $s - 1$로 나눈 $\mathsf{Z}(s)/(s - 1)$이 $0$인 것은 정확히 $\mathsf{Z}(s) = 0$일 때이다. $1 < \operatorname{Re} s$이면 [[zeta-times-mobius-series|제타 함수의 역수]]의 (2)에 의해 $\zeta_0(s) \ne 0$이므로 (1)에 의해 $\mathsf{Z}(s) \ne 0$이다.

**5의 증명.** [[p-series|p-급수]]의 (1)에 의해 $u \le 1$이면 실수 항 $n^{-u}$의 급수는 발산하고, [[complex-series|복소 급수]]의 (3)에 의해 복소수 항으로 읽어도 발산한다. 발산하는 급수에는 합이 없다. $1 < \operatorname{Re} s$일 때는 (1)에 의해 $\zeta(s)$가 급수의 합이다.

**6의 증명.** Z (5)에 의해 $0 < \operatorname{Re} \overline{s}$이고 $\mathsf{Z}(\overline{s}) = \overline{\mathsf{Z}(s)}$이다. $\overline{s} = 1$이면 $s = \overline{1} = 1$이 되므로 $\overline{s} \ne 1$이다. [[complex-conjugate]]의 (2)에 의해
$$
\zeta(\overline{s}) = \frac{\overline{\mathsf{Z}(s)}}{\overline{s} - 1} = \overline{\Bigl( \frac{\mathsf{Z}(s)}{s - 1} \Bigr)} = \overline{\zeta(s)}
$$
이다. $u$가 $1$이 아닌 양의 실수이면 $\overline{\zeta(u)} = \zeta(u)$이므로 [[complex-conjugate]]의 (4)에 의해 $\zeta(u)$는 실수인 복소수이다.

**7의 증명.** [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해
$$
\zeta'(s) = \frac{\mathsf{Z}'(s)(s - 1) - \mathsf{Z}(s)}{(s - 1)^2}
$$
이다. $\mathsf{Z}(s) \ne 0$이면 $\zeta(s) = \mathsf{Z}(s)/(s - 1) \ne 0$이므로 나눌 수 있고
$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)} &= \frac{\mathsf{Z}'(s)(s - 1) - \mathsf{Z}(s)}{(s - 1)\,\mathsf{Z}(s)} \\
&= \frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)} - \frac{1}{s - 1}
\end{aligned}
$$
이다. 부호를 바꾸면 구하는 식이다. $1 < \operatorname{Re} s$이면 (4)에 의해 $\mathsf{Z}(s) \ne 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\zeta(\tfrac{1}{2})$의 값과 부분합]
$\mathsf{Z}(\tfrac{1}{2}) = 0.7301\ldots$을 $-\tfrac{1}{2}$로 나누면 $\zeta(\tfrac{1}{2}) = -1.4603\ldots$입니다. 한편 $\sum_{n=1}^{N} n^{-1/2}$은 $N = 1, 10, 100, 10000$에서 $1$, $5.0209\ldots$, $18.5896\ldots$, $198.5446\ldots$로 한없이 커집니다. 양수만 더한 수가 음수로 가지 않으니, $\zeta(\tfrac{1}{2})$이 이 급수의 합이 아니라는 것은 부호만 보아도 알 수 있습니다.
:::

:::example[$s = 1 + i$에서의 값]
$\operatorname{Re} s = 1$이므로 [[riemann-zeta-function|리만 제타 함수]]의 정의역 밖이지만 넓힌 함수의 값은 있습니다. 계산하면 $\zeta(1 + i) = 0.5821\ldots - 0.9268\ldots i$입니다. $s - 1 = i$이므로 $\mathsf{Z}(1 + i) = i\,\zeta(1 + i) = 0.9268\ldots + 0.5821\ldots i$입니다. (6)에 의해 $\zeta(1 - i) = 0.5821\ldots + 0.9268\ldots i$입니다.
:::

:::counterexample[(3)의 (i)에서 $\mathbb{H}_1$과 만나지 않는 영역을 잡으면]
$V = \{s \in \mathbb{H}_0 : \operatorname{Re} s < 1\}$은 영역이고 $V \cap \mathbb{H}_1 = \emptyset$입니다. $V$에서 $h = \zeta + 1$로 정한 함수는 정칙이고, $V \cap \mathbb{H}_1$에는 점이 없으므로 "$V \cap \mathbb{H}_1$의 모든 점에서 $h = \zeta_0$"도 참입니다. 그러나 $V$의 어느 점에서도 $h = \zeta$가 아닙니다. 값을 정해 주는 열린집합이 $V$ 안에 있어야 합니다.
:::

## 역사와 맥락

Garcia는 $\zeta$를 $\mathbb{C} - \{1\}$까지 넓힐 수 있고, 넓힌 함수가 $-2, -4, -6, \dots$에서 $0$이 되며 $0 < \operatorname{Re} s < 1$인 띠 안에도 영점이 무한히 많다고 적습니다. 띠 안의 영점이 모두 $\operatorname{Re} s = \tfrac{1}{2}$ 위에 있다는 것이 리만 가설이고, Garcia에 따르면 리만이 1859년에 처음 내놓은 이 문제는 아직 풀리지 않았습니다. 이 강의는 이 문단의 내용을 증명하지 않고, 증명에 쓰지도 않습니다.

## 확인 질문

:::check[누군가 $\tfrac{1}{s - 1} + 1 - s \int_1^{\infty} \tfrac{x - \lfloor x \rfloor}{x^{s + 1}}\,dx$로 $\zeta$를 $\mathbb{H}_0 - \{1\}$까지 넓혔다면, 여기의 $\zeta$와 다를 수 있는가?]
그 식이 $\mathbb{H}_0 - \{1\}$에서 정칙인 함수를 정하고 $1 < \operatorname{Re} s$에서 $\sum n^{-s}$과 같다면 다를 수 없습니다. (3)의 (ii)가 바로 그 말입니다. 확인할 것은 정칙이라는 것과 $\mathbb{H}_1$에서의 값, 두 가지입니다.
:::

:::check[$(s - 1)^2 \zeta(s)$를 $s = 1$에서 채운 함수의 $1$에서의 값은?]
$0$입니다. $(s - 1)^2 \zeta(s) = (s - 1)\,\mathsf{Z}(s)$이고 오른쪽은 $\mathbb{H}_0$ 전체에서 정칙이며 $s = 1$에서 $0 \cdot 1 = 0$입니다. $(s - 1)\,\zeta(s)$를 채운 함수 $\mathsf{Z}$의 $1$에서의 값은 $0$이 아니므로, $\zeta$의 극 $1$의 위수는 $2$가 아니라 $1$입니다.
:::
