---
title: 이차 수체의 정수환의 꼴
title_en: The Form of the Ring of Integers of a Quadratic Field
aliases: [정수환의 꼴, 이차 정수환의 원소, ring of integers of Q(√d), "𝒪_d = ℤ[(1+√d)/2]"]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 원소 x + y√d 가 정수환 𝒪_d 에 드는 것은, d 를 4 로 나눈 나머지가 2 나 3 이면 정확히 x, y 가 정수일 때이고, 나머지가 1 이면 정확히 2x, 2y 가 홀짝이 같은 정수일 때이다. 그래서 𝒪_d 는 앞의 경우 m + n√d 전체, 뒤의 경우 m + n(1 + √d)/2 전체(m, n 은 정수)이고, 각 원소의 m, n 은 하나뿐이다. (1 + √d)/2 는 X² − X − (d − 1)/4 의 근이다.
requires: [even-and-odd, divisibility, division-theorem, congruence-modulo-n, rational-numbers-field, complex-field, splitting-fields-in-complex-numbers, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integrality-by-norm-and-trace]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, exercise [Annoying but straightforward] alg-NT/norm-trace.tex:261–272; Example [Ring of integers of K = ℚ(√3)] :274–286; Example [Ring of integers of K = ℚ(√5)] :287–297; 일반 공식 :298–305; Unique factorization (finally!) 장, The factoring algorithm 절, alg-NT/dedekind.tex:389–397"
    checked: original
    note: "261–272행의 연습문제는 유리수 a, b 와 제곱 인수가 없는 양의 정수 d 에 대하여, d ≡ 2, 3 (mod 4) 이면 2a, a² − db² ∈ ℤ 인 것이 정확히 a, b ∈ ℤ 일 때이고, d ≡ 1 (mod 4) 이면 정확히 a, b ∈ ℤ 이거나 a − 1/2, b − 1/2 ∈ ℤ 일 때임을 보이라고 하며, 4 로 나눈 나머지를 보라고만 적는다. 이 항목의 (1)은 그 연습문제를 음의 d 까지 진술하고 증명한 것이다. 274–297행의 두 예는 ℚ(√3) 의 정수환이 m + n√3 전체이고 ℚ(√5) 의 정수환이 m + n(1 + √5)/2 전체라고 적고, 뒤의 예는 (1 + √5)/2 가 x² − x − 1 의 근이라는 것을 덧붙인다. 298–305행은 일반 d 에서 정수환이 d ≡ 2, 3 (mod 4) 이면 ℤ[√d], d ≡ 1 (mod 4) 이면 ℤ[(1 + √d)/2] 라고 d 의 부호를 가리지 않고 적는다. 이 항목의 (2)가 그 공식이다. 출처의 연습문제가 양의 d 만 다루므로, 음의 d 의 경우는 출처에서 그 공식 한 줄에만 있다. dedekind.tex:389–397 은 같은 공식을 다시 적는다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절, Example 2.3.15, p.30; 2.3.2절, Example 2.3.14, p.30"
    checked: original
    note: "Example 2.3.15 는 ℚ(√5) 의 a + b√5 가 정수환에 들려면 2a ∈ ℤ, a² − 5b² ∈ ℤ 이어야 하고, 그러면 a = a₀/2 이고 5b² ∈ (1/4)ℤ 이므로 b ∈ (1/2)ℤ 이며, a 의 분모가 2 이면 b 의 분모도 2 여야 한다고 적어 정수환이 ℤ[ϕ](ϕ = (1 + √5)/2)임을 보인다. 이 항목의 (1)의 증명은 같은 길을 d 에 대하여 따라간 것이고, 'b ∈ (1/2)ℤ' 의 단계는 제곱 인수가 없는 정수의 (4)로 했다. Example 2.3.14 는 ℚ(i) 의 정수환이 ℤ[i] 라고 적는다. 이것은 (2)의 (i)의 d = −1 의 경우이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]], 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]], 합동 $a \equiv b \pmod 4$는 [[congruence-modulo-n|합동]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). 그 항목의 (3)에 의해 $d \equiv 1$, $d \equiv 2$, $d \equiv 3 \pmod 4$ 가운데 정확히 하나가 성립한다. $\alpha = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)는 $\iota(\mathbb{Q})(\sqrt{d})$의 원소이다.

1. (좌표에 의한 판정)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면, $\alpha \in \mathcal{O}_d$인 것은 정확히 $x$와 $y$가 모두 정수일 때이다.
   - (ii) $d \equiv 1 \pmod 4$이면, $\alpha \in \mathcal{O}_d$인 것은 정확히 $2x$와 $2y$가 정수이고 $2x - 2y$가 짝수일 때이다. 곧 $x$, $y$가 모두 정수이거나, $x - \frac{1}{2}$과 $y - \frac{1}{2}$이 모두 정수일 때이다.
   - (iii) 어느 경우든 $\alpha \in \mathcal{O}_d$이면 $2x$와 $2y$는 정수이다. 또 어느 경우든 정수 $m$, $n$에 대하여 $m + n\sqrt{d} \in \mathcal{O}_d$이다.
2. (정수환의 꼴)
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면
     $$
     \begin{aligned}
     \mathcal{O}_d = \{&m + n\sqrt{d} : \\
     &m, n \in \mathbb{Z}\}
     \end{aligned}
     $$
     이다.
   - (ii) $d \equiv 1 \pmod 4$이면 $\frac{d - 1}{4}$은 정수이고
     $$
     \begin{aligned}
     \mathcal{O}_d = \Bigl\{&m + n \cdot \frac{1 + \sqrt{d}}{2} : \\
     &m, n \in \mathbb{Z}\Bigr\}
     \end{aligned}
     $$
     이다. 여기서 정수 $m$, $n$에 대하여 $m + n \cdot \frac{1 + \sqrt{d}}{2} = \bigl(m + \frac{n}{2}\bigr) + \frac{n}{2}\sqrt{d}$이다.
   - (iii) (좌표는 하나뿐이다) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 모든 $\beta \in \iota(\mathbb{Q})(\sqrt{d})$에 대하여 $\beta = u + v\sqrt{d}$인 유리수 $u$, $v$가 정확히 하나씩 있다. $d \equiv 1 \pmod 4$이면 모든 $\beta \in \iota(\mathbb{Q})(\sqrt{d})$에 대하여 $\beta = u + v \cdot \frac{1 + \sqrt{d}}{2}$인 유리수 $u$, $v$가 정확히 하나씩 있다. 어느 경우든 $\beta \in \mathcal{O}_d$인 것은 정확히 이 $u$, $v$가 모두 정수일 때이다. 특히 $\mathcal{O}_d$의 각 원소마다 (i), (ii)의 정수 $m$, $n$은 정확히 하나씩이다.
3. ($\frac{1 + \sqrt{d}}{2}$) $d \equiv 1 \pmod 4$이고 $k = \frac{d - 1}{4}$이라 하자. 그러면
   $$
   \begin{aligned}
   \operatorname{Tr}_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= 1, \\
   \operatorname{Nm}_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= -k
   \end{aligned}
   $$
   이고, $\frac{1 + \sqrt{d}}{2}$는 $\mathcal{O}_d$의 원소로서 정수 계수 모닉 다항식 $X^2 - X - k$를 옮긴 다항식의 근이다. 또
   $$
   \begin{aligned}
   \sigma_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= 1 - \frac{1 + \sqrt{d}}{2}, \\
   \Bigl(\frac{1 + \sqrt{d}}{2}\Bigr)^2 &= \frac{1 + \sqrt{d}}{2} + \iota(k)
   \end{aligned}
   $$
   이다.
:::

:::english
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ with the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Even and odd integers, divisibility $a \mid b$ and congruence $a \equiv b \pmod 4$ are as in the respective entries.

**Setting.** $d$ is a squarefree integer other than $1$. By (3) of that entry, exactly one of $d \equiv 1$, $d \equiv 2$, $d \equiv 3 \pmod 4$ holds. $\alpha = x + y\sqrt{d}$ with $x, y \in \mathbb{Q}$ is an element of $\iota(\mathbb{Q})(\sqrt{d})$.

1. (Criterion by coordinates)
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $\alpha \in \mathcal{O}_d$ exactly when $x$ and $y$ are both integers.
   - (ii) If $d \equiv 1 \pmod 4$, then $\alpha \in \mathcal{O}_d$ exactly when $2x$ and $2y$ are integers and $2x - 2y$ is even. That is, exactly when $x$, $y$ are both integers or $x - \frac{1}{2}$ and $y - \frac{1}{2}$ are both integers.
   - (iii) In either case, $\alpha \in \mathcal{O}_d$ implies that $2x$ and $2y$ are integers. Also in either case, $m + n\sqrt{d} \in \mathcal{O}_d$ for all integers $m$, $n$.
2. (The form of the ring of integers)
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then
     $$
     \begin{aligned}
     \mathcal{O}_d = \{&m + n\sqrt{d} : \\
     &m, n \in \mathbb{Z}\}.
     \end{aligned}
     $$
   - (ii) If $d \equiv 1 \pmod 4$, then $\frac{d - 1}{4}$ is an integer and
     $$
     \begin{aligned}
     \mathcal{O}_d = \Bigl\{&m + n \cdot \frac{1 + \sqrt{d}}{2} : \\
     &m, n \in \mathbb{Z}\Bigr\}.
     \end{aligned}
     $$
     Here, for integers $m$, $n$, $m + n \cdot \frac{1 + \sqrt{d}}{2} = \bigl(m + \frac{n}{2}\bigr) + \frac{n}{2}\sqrt{d}$.
   - (iii) (Coordinates are unique) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then for every $\beta \in \iota(\mathbb{Q})(\sqrt{d})$ there is exactly one pair of rational numbers $u$, $v$ with $\beta = u + v\sqrt{d}$. If $d \equiv 1 \pmod 4$, then for every $\beta \in \iota(\mathbb{Q})(\sqrt{d})$ there is exactly one pair of rational numbers $u$, $v$ with $\beta = u + v \cdot \frac{1 + \sqrt{d}}{2}$. In either case, $\beta \in \mathcal{O}_d$ exactly when these $u$, $v$ are both integers. In particular, for each element of $\mathcal{O}_d$ the integers $m$, $n$ in (i), (ii) are unique.
3. ($\frac{1 + \sqrt{d}}{2}$) Let $d \equiv 1 \pmod 4$ and $k = \frac{d - 1}{4}$. Then
   $$
   \begin{aligned}
   \operatorname{Tr}_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= 1, \\
   \operatorname{Nm}_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= -k,
   \end{aligned}
   $$
   and $\frac{1 + \sqrt{d}}{2}$ is an element of $\mathcal{O}_d$ which is a root of the image of the monic integer polynomial $X^2 - X - k$. Moreover
   $$
   \begin{aligned}
   \sigma_d\Bigl(\frac{1 + \sqrt{d}}{2}\Bigr) &= 1 - \frac{1 + \sqrt{d}}{2}, \\
   \Bigl(\frac{1 + \sqrt{d}}{2}\Bigr)^2 &= \frac{1 + \sqrt{d}}{2} + \iota(k).
   \end{aligned}
   $$
:::

## 직관

노름과 대각합에 의한 판정은 "$2x$와 $x^2 - dy^2$이 정수"라는 조건을 줍니다. $2x$가 정수이면 $x$의 분모는 많아야 $2$이고, 그러면 $dy^2$의 분모도 많아야 $4$여서 $d$에 제곱 인수가 없다는 것이 $y$의 분모도 많아야 $2$로 만듭니다. 남는 것은 $x$와 $y$가 반정수(정수에 $\frac{1}{2}$을 더한 수)일 수 있느냐이고, 이것을 $4$로 나눈 나머지가 정합니다. $x = y = \frac{1}{2}$일 때 $x^2 - dy^2 = \frac{1 - d}{4}$이 정수인 것은 정확히 $d \equiv 1 \pmod 4$일 때입니다.

그래서 $d \equiv 1 \pmod 4$일 때만 정수환이 "정수 좌표" 바깥으로 넓어지고, 넓어진 만큼을 $\frac{1 + \sqrt{d}}{2}$ 하나가 채웁니다. 이 원소는 정수 계수 모닉 이차식 $X^2 - X - \frac{d - 1}{4}$의 근이라 $\sqrt{d}$와 같은 자격을 가집니다.

## 증명

:::idea
노름과 대각합에 의한 판정의 (2)에서 $A = 2x$, $B = 2y$로 두면 조건은 "$A$, $B$가 정수이고 $4 \mid A^2 - dB^2$"이 된다. $A$, $B$의 홀짝을 나누어 $A^2 - dB^2$을 $4$로 나눈 나머지를 보면, 홀수인 $B$가 허락되는 것은 $d \equiv 1 \pmod 4$일 때뿐이다.
:::

:::hint
정수 $a$와 $s \in \{0, 1\}$에 대하여 $(2a + s)^2 = 4(a^2 + as) + s$이다.
:::

:::hint
$d \equiv 1 \pmod 4$일 때 $\beta = x + y\sqrt{d}$를 $u + v \cdot \frac{1 + \sqrt{d}}{2}$로 쓰려면 $v = 2y$, $u = x - y$로 둔다.
:::

:::proof
**쓰는 사실.** [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (3)에 의해 [[division-theorem|나눗셈 정리]]로 $d = 4q + r$인 정수 $q$와 $r \in \{1, 2, 3\}$이 있고, [[congruence-modulo-n|합동]]의 정의에 의해 $d \equiv r \pmod 4$이다. 이 $r$은 하나뿐이다. 정수 $c$에 대하여 $4 \mid c$인 것은 정확히 $c = 4e$인 정수 $e$가 있을 때이므로, $-3 \le c \le 3$이고 $4 \mid c$이면 $c = 0$이다($e \ne 0$이면 $|4e| \ge 4$이다). 유리수의 계산에서 $2x$를 $A$, $2y$를 $B$로 쓰면($A$, $B$는 이 증명 안에서만 쓰는 이름)
$$
A^2 - dB^2 = 4(x^2 - dy^2)
$$
이다.

**주장 1.** $\alpha \in \mathcal{O}_d$인 것은 정확히 $A$, $B$가 정수이고 $4 \mid A^2 - dB^2$일 때이다. $\alpha \in \mathcal{O}_d$이면 [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (2)에 의해 $A$와 $N = x^2 - dy^2$은 정수이다. 그러면 $dB^2 = A^2 - 4N$은 정수이고 $dB^2 = d \cdot B \cdot B$이므로, 제곱 인수가 없는 정수의 (4)를 유리수 $B$에 쓰면 $B$는 정수이다. 또 $A^2 - dB^2 = 4N$이므로 $4 \mid A^2 - dB^2$이다. 거꾸로 $A$, $B$가 정수이고 $A^2 - dB^2 = 4N$인 정수 $N$이 있으면 $x^2 - dy^2 = N$은 정수이고 $2x = A$도 정수이므로, 같은 판정의 (2)에 의해 $\alpha \in \mathcal{O}_d$이다.

**주장 2 (홀짝에 의한 계산).** $A$, $B$가 정수라 하자. [[even-and-odd|짝수와 홀수]]에 의해 $A = 2a + s$, $B = 2b + t$인 정수 $a$, $b$와 $s, t \in \{0, 1\}$이 있고, $s = 0$인 것은 정확히 $A$가 짝수일 때, $t = 0$인 것은 정확히 $B$가 짝수일 때이다. $s^2 = s$, $t^2 = t$이므로
$$
\begin{aligned}
A^2 - dB^2 &= 4(a^2 + as) + s \\
&\quad - d\bigl(4(b^2 + bt) + t\bigr) \\
&= 4\bigl(a^2 + as - d(b^2 + bt)\bigr) \\
&\quad + (s - dt)
\end{aligned}
$$
이다. 따라서 $4 \mid A^2 - dB^2$인 것은 정확히 $4 \mid s - dt$일 때이다.

- $t = 0$이면 $s - dt = s \in \{0, 1\}$이므로 $4 \mid s - dt$인 것은 정확히 $s = 0$일 때이다.
- $t = 1$이면 $s - d = (s - r) - 4q$이므로 $4 \mid s - d$인 것은 정확히 $4 \mid s - r$일 때이다. $-3 \le s - r \le 0$이므로 이것은 정확히 $s = r$일 때, 곧 $s = 1$이고 $r = 1$일 때이다.

곧 $4 \mid A^2 - dB^2$인 것은 정확히 $A$, $B$가 모두 짝수이거나, $r = 1$이고 $A$, $B$가 모두 홀수일 때이다.

**(1)** (i) $r \in \{2, 3\}$이면 주장 1과 주장 2에 의해 $\alpha \in \mathcal{O}_d$인 것은 정확히 $A = 2x$, $B = 2y$가 모두 짝수인 정수일 때이다. $2x = 2a$이면 $x = a$이고 거꾸로 $x$가 정수이면 $2x$는 짝수이므로, 이것은 정확히 $x$, $y$가 정수일 때이다.

(ii) $r = 1$이면 주장 1과 주장 2에 의해 $\alpha \in \mathcal{O}_d$인 것은 정확히 $A$, $B$가 홀짝이 같은 정수일 때이다. $A$, $B$의 홀짝이 같으면 $A - B = 2(a - b)$는 짝수이다. 홀짝이 다르면 $A - B$는 $2(a - b - 1) + 1$이거나 $2(a - b) + 1$이므로 홀수이고, 짝수와 홀수의 받아들인 사실에 의해 짝수가 아니다. 따라서 이것은 정확히 $2x - 2y$가 짝수일 때이다. $A$, $B$가 모두 짝수이면 위처럼 $x$, $y$가 정수이고, 모두 홀수이면 $x - \frac{1}{2} = a$, $y - \frac{1}{2} = b$가 정수이다. 거꾸로 $x - \frac{1}{2} = a$, $y - \frac{1}{2} = b$가 정수이면 $A = 2a + 1$, $B = 2b + 1$은 홀수이다.

(iii) 첫 문장은 주장 1이다. 정수 $m$, $n$에 대하여 $A = 2m$, $B = 2n$은 모두 짝수이므로 주장 2에 의해 $4 \mid A^2 - dB^2$이고, 주장 1에 의해 $m + n\sqrt{d} \in \mathcal{O}_d$이다.

**(2)** (i) [[quadratic-field|이차 수체]]의 (2)에 의해 $\iota(\mathbb{Q})(\sqrt{d})$의 원소는 모두 $x + y\sqrt{d}$($x, y \in \mathbb{Q}$) 꼴이므로 (1)의 (i)이 곧 이 등식이다.

(ii) $d \equiv 1 \pmod 4$이면 $4 \mid d - 1$이므로 $d - 1 = 4k$인 정수 $k$가 있고 $\frac{d - 1}{4} = k$이다. 정수 $m$, $n$에 대하여, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$가 환 동형사상이므로
$$
\begin{aligned}
&\iota(m) + \iota(n)\Bigl(\iota\bigl(\tfrac{1}{2}\bigr) + \iota\bigl(\tfrac{1}{2}\bigr)\sqrt{d}\Bigr) \\
&\quad = \iota\bigl(m + \tfrac{n}{2}\bigr) + \iota\bigl(\tfrac{n}{2}\bigr)\sqrt{d}
\end{aligned}
$$
이다. 이것이 둘째 문장이다. 아래 (iii)에서 $\beta \in \mathcal{O}_d$인 것은 정확히 $\beta = u + v \cdot \frac{1 + \sqrt{d}}{2}$인 정수 $u$, $v$가 있을 때이므로 등식이 성립한다.

(iii) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 첫 문장은 이차 수체의 (2)이고, 마지막 판정은 (1)의 (i)이다.

$d \equiv 1 \pmod 4$라 하자. $\beta = x + y\sqrt{d}$($x, y \in \mathbb{Q}$)라 하고 $v = 2y$, $u = x - y$로 두면 (ii)의 계산에 의해
$$
\begin{aligned}
u + v \cdot \frac{1 + \sqrt{d}}{2} &= \Bigl(u + \frac{v}{2}\Bigr) + \frac{v}{2}\sqrt{d} \\
&= x + y\sqrt{d}
\end{aligned}
$$
이다(이 계산은 $u$, $v$가 유리수여도 같다). 거꾸로 유리수 $u'$, $v'$이 $\beta = u' + v' \cdot \frac{1 + \sqrt{d}}{2} = (u' + \frac{v'}{2}) + \frac{v'}{2}\sqrt{d}$를 만족하면, 이차 수체의 (2)의 좌표의 유일성에 의해 $\frac{v'}{2} = y$, $u' + \frac{v'}{2} = x$이므로 $v' = v$, $u' = u$이다.

이 $u$, $v$에 대하여 $2x = 2u + v$, $2y = v$, $2x - 2y = 2u$이다. $u$, $v$가 정수이면 $2x$, $2y$는 정수이고 $2x - 2y = 2u$는 짝수이므로 (1)의 (ii)에 의해 $\beta \in \mathcal{O}_d$이다. 거꾸로 $\beta \in \mathcal{O}_d$이면 (1)의 (ii)에 의해 $v = 2y$와 $2x$는 정수이고 $2u = 2x - 2y$는 짝수이므로 $2u = 2e$인 정수 $e$가 있어 $u = e$는 정수이다.

마지막 문장은 정수가 유리수이므로([[rational-numbers-field|유리수체]]의 (1)) 이 유일성에서 나온다.

**(3)** $\frac{1 + \sqrt{d}}{2} = \frac{1}{2} + \frac{1}{2}\sqrt{d}$이므로 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 대각합은 $2 \cdot \frac{1}{2} = 1$이고 노름은 $\frac{1}{4} - d \cdot \frac{1}{4} = \frac{1 - d}{4} = -k$이다. 둘 다 정수이므로 노름과 대각합에 의한 정수환의 판정의 (1)에 의해 $\frac{1 + \sqrt{d}}{2} \in \mathcal{O}_d$이고 정수 계수 모닉 다항식 $X^2 - X - k$를 옮긴 다항식의 근이다. 그 근이라는 것을 풀어 쓰면, 노름과 대각합의 (4)의 마지막 문장에 의해 $(\frac{1 + \sqrt{d}}{2})^2 = 1 \cdot \frac{1 + \sqrt{d}}{2} - (-k) = \frac{1 + \sqrt{d}}{2} + \iota(k)$이다. [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 정의에 의해 $\sigma_d(\frac{1}{2} + \frac{1}{2}\sqrt{d}) = \frac{1}{2} - \frac{1}{2}\sqrt{d} = 1 - (\frac{1}{2} + \frac{1}{2}\sqrt{d})$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −15 와 d = 17 의 반정수 좌표]
$-15 = 4 \cdot (-4) + 1$이므로 $-15 \equiv 1 \pmod 4$이고, $\frac{1}{2} + \frac{1}{2}\sqrt{-15}$의 노름은 $\frac{1}{4} + \frac{15}{4} = 4$, 대각합은 $1$입니다. 그래서 이 원소는 $\mathcal{O}_{-15}$에 들고 $X^2 - X + 4$의 근입니다. $17 \equiv 1 \pmod 4$이고 $\frac{1 + \sqrt{17}}{2}$의 노름은 $\frac{1 - 17}{4} = -4$이어서 $X^2 - X - 4$의 근입니다. 두 경우 모두 (3)의 $-k$가 노름입니다.
:::

:::example[좌표를 바꾸어 쓰기]
$d = 5$에서 $\frac{7}{2} + \frac{3}{2}\sqrt{5}$는 $x = \frac{7}{2}$, $y = \frac{3}{2}$이고 $2x - 2y = 4$가 짝수이므로 $\mathcal{O}_5$에 듭니다. (2)의 (iii)의 증명처럼 $v = 2y = 3$, $u = x - y = 2$로 두면
$$
\frac{7}{2} + \frac{3}{2}\sqrt{5} = 2 + 3 \cdot \frac{1 + \sqrt{5}}{2}
$$
입니다.
:::

:::counterexample[4 로 나눈 나머지가 3 이면 반정수 좌표가 허락되지 않는다]
$d = -1 \equiv 3 \pmod 4$에서 $\frac{1}{2} + \frac{1}{2}i$의 노름은 $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$이어서 정수가 아닙니다. 그래서 $\frac{1}{2} + \frac{1}{2}i \notin \mathcal{O}_{-1}$이고, (1)의 (ii)의 결론은 $d \equiv 3 \pmod 4$에서 성립하지 않습니다. $d = 3$의 $\frac{1}{2} + \frac{1}{2}\sqrt{3}$도 노름이 $-\frac{1}{2}$이라 같습니다.
:::

:::counterexample[홀짝이 다른 반정수 좌표]
$d = 13 \equiv 1 \pmod 4$이어도 $\frac{1}{2} + \sqrt{13}$은 $2x = 1$, $2y = 2$의 홀짝이 달라 $\mathcal{O}_{13}$에 들지 않습니다. 실제로 노름이 $\frac{1}{4} - 13 = -\frac{51}{4}$입니다. (1)의 (ii)에서 $2x - 2y$가 짝수라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$d = -3$에서 $\mathcal{O}_{-3}$의 원소 $\sqrt{-3}$을 $m + n \cdot \frac{1 + \sqrt{-3}}{2}$로 쓰면 $m$, $n$은?]
$x = 0$, $y = 1$이므로 $n = 2y = 2$, $m = x - y = -1$입니다. 곧 $\sqrt{-3} = -1 + 2 \cdot \frac{1 + \sqrt{-3}}{2}$입니다.
:::

:::check[$d \equiv 2 \pmod 4$이면 $\frac{1 + \sqrt{d}}{2}$는 $\mathcal{O}_d$에 드는가?]
들지 않습니다. $x = y = \frac{1}{2}$이 정수가 아니므로 (1)의 (i)에 의해 들지 않습니다. 노름 $\frac{1 - d}{4}$이 정수가 아닌 것으로도 볼 수 있습니다($d - 1$이 홀수입니다).
:::
