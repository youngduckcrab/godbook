---
title: 감는 수로 본 대수학의 기본정리
title_en: The Fundamental Theorem of Algebra via Winding Numbers
aliases: [대수학의 기본정리의 위상적 증명, 감는 수와 다항함수의 근, fundamental theorem of algebra, topological proof of the fundamental theorem of algebra]
kind: theorem
field: algebraic-topology
msc: ["55M25", "30C15"]
level: undergrad
summary: 상수함수가 아닌 복소 다항함수는 근을 갖는다. 차수가 d 이고 최고차계수가 a_d 인 다항함수 p 는 충분히 큰 원 위에서 a_d z^d 와 가까워 그 원을 따라 0 둘레를 d 번 돌고, 원판 위의 연속함수가 경계에서 0 이 아닌 횟수만큼 돌면 원판 안에 근이 있다.
requires: [set, function, function-composition, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, linearity-and-order-of-finite-sums, series-indexed-from-zero, prime-number, well-ordering-principle, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, complex-plane-as-metric-space, continuity-of-complex-operations, complex-polynomial-function, growth-of-complex-polynomial, fundamental-theorem-of-algebra, continuous-path, fundamental-group-of-circle, winding-number, properties-of-winding-number, dog-on-a-leash, circle-not-retract-of-disk]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Theorem 3.7 과 그 증명 (cc.tex:1132–1174, p. 9)"
    checked: original
    note: "출처 Theorem 3.7 은 최고차계수가 1 인 n 차 복소 다항식 p(z) = zⁿ + a_{n−1}z^{n−1} + ⋯ + a₀ 이 n > 0 이면 근을 갖는다는 것이다. 이 항목의 (1)은 최고차계수가 0 이 아닌 아무 복소수인 경우까지 같은 진술이다. 출처의 증명은 |z| > 1 + |a_{n−1}| + ⋯ + |a₀| 인 원 S¹(R) 위에서 p_t(z) = zⁿ + t(a_{n−1}z^{n−1} + ⋯ + a₀) 가 0 을 피하는 호모토피임을 보이고, 근이 없으면 p|S¹(R) 가 축약가능한 ℂ 를 거쳐 영호모토픽이 되어 z ↦ zⁿ 이 유도하는 n 배와 어긋난다고 한다. 그 부등식 사슬의 둘째 부등호 '|a_{n−1}||z|^{n−1} + ⋯ + |a₀| < |a_{n−1}||z|^{n−1} + ⋯ + |a₀||z|^{n−1}' 은 낮은 차의 계수가 a_{n−1} 말고 모두 0 이거나 n = 1 이면 양쪽이 같으므로 '≤' 여야 한다. 마지막 부등호가 엄격하므로 결론 |a_{n−1}z^{n−1} + ⋯ + a₀| < |z|ⁿ 은 그대로 성립한다. 이 항목의 (2)는 같은 반지름의 원 위의 어림을 목줄 보조정리에 넣어 감는 수 d 를 얻고, 원판 위의 근은 호모토피 대신 '원은 닫힌 원판의 수축이 아니다'의 (3)으로 얻는다."
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, Exercise 5.4.10 (p.141)"
    checked: original
    note: "출처 연습문제 5.4.10 은 최고차계수가 1 인 P(z) = zⁿ + a_{n−1}z^{n−1} + ⋯ + a₀ 과 M > max{1, Σ|a_j|} 에 대하여 P 가 원판 Δ_M(0) 안에 (중복도를 세어) n 개의 근을 갖고 바깥에는 근이 없음을 대수학의 기본정리를 쓰지 않고 보이라고 한다. 이 항목의 (2)의 (i)이 '바깥에는 근이 없다'와 같은 반지름 조건의 진술이고, (2)의 (ii)의 감는 수 d 는 출처가 편각 원리로 세는 근의 개수 n 에 대응한다. 이 항목은 근의 중복도를 세지 않는다."
  - ref: beck-first-course-complex-analysis
    loc: "Isolated Singularities and the Residue Theorem 장의 연습문제, 루셰 정리로 대수학의 기본정리를 다시 증명하라는 문제 (source/exercises-chap9.ptx:443–464); Taking Cauchy's Formulas to the Limit 절, Proposition polynomialestimate (source/sec_cauchytothelimit.ptx:19–55); Argument Principle and Rouché's Theorem 절, Example roucheexample (source/sec_argprinc.ptx:212–248)"
    checked: original
    note: "출처의 연습문제는 대수학의 기본정리를 루셰 정리로 다시 증명하라고 하고, 힌트로 p 를 f(z) = a_n zⁿ 과 나머지 g 로 나누어 큰 원 위에서 루셰 정리의 조건이 성립하게 하라고 한다. 이 항목의 (2)의 (ii)가 같은 나눔(a_d z^d 와 나머지)을 목줄 보조정리의 (3)에 넣는다. 그 힌트가 먼저 쓰라고 하는 출처 Proposition polynomialestimate 는 차수 d 인 다항식에 실수 R 이 있어 |z| ≥ R 이면 ½|a_d||z|^d ≤ |p(z)| ≤ 2|a_d||z|^d 라는 것이고, 이 항목의 (2)의 (i)은 R 을 계수로 밝힌 꼴로 그 아래쪽 어림에서 나오는 것과 같은 결론(|z| ≥ R 이면 p(z) ≠ 0)을 진술한다. 출처 Example roucheexample 은 z⁵ + z⁴ + z³ + z² + z + 1 의 근이 모두 반지름 2 인 원 안에 있음을 그 원 위에서 z⁵ 와 견주어 보이고, 예시 '반지름을 정해 근의 자리를 가두기'가 2z² + z + 1 의 근을 같은 반지름 2 의 원 안에 가두는 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱 $z^k$는 [[power-of-a-complex-number]], $0$부터의 합은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. 복소 다항함수와 그 표현, 계수, 끝 번호는 [[complex-polynomial-function|복소 다항함수]]의 것이고, 근은 [[fundamental-theorem-of-algebra|대수학의 기본정리]]의 것이다. 열린 공 $B(0, R)$와 닫힌 공 $C(0, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 원 위를 도는 연속 경로 $\eta_1$은 [[fundamental-group-of-circle|원의 기본군]]의 것이고, 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 본다. 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 양의 실수 $R$에 대하여 $R\eta_1$은 $t \in [0, 1]$에서의 값이 $R\eta_1(t)$인 연속 경로이고, 함수 $p : \mathbb{C} \to \mathbb{C}$에 대하여 $p \circ (R\eta_1)$은 $t$에서의 값이 $p(R\eta_1(t))$인 함수이다.

다음이 성립한다.

1. (대수학의 기본정리) 상수함수가 아닌 복소 다항함수 $p$는 근을 갖는다. 곧 $p(z_0) = 0$인 복소수 $z_0$이 있다.
2. (큰 원 위의 감는 수) 복소 다항함수 $p$가 표현 $p(z) = \sum_{k=0}^{d} a_k z^k$를 갖고 $d \ge 1$, $a_d \ne 0$이라 하자. $C = \sum_{k=0}^{d-1} |a_k|$로 두고, $R$가 $R \ge 1$이고 $C < |a_d|\,R$인 실수라 하자. 예를 들어 $R = 1 + C|a_d|^{-1}$이 그렇다.
   - (i) $|z| \ge R$인 모든 복소수 $z$에서 $p(z) \ne 0$이다. 곧 $p$의 근은 모두 열린 공 $B(0, R)$에 든다.
   - (ii) $p \circ (R\eta_1)$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고, $0$은 그 상에 들지 않으며 $W(p \circ (R\eta_1), 0) = d$이다.
   - (iii) $p$는 $B(0, R)$에 근을 갖는다.

(1)은 복소수 강의의 [[fundamental-theorem-of-algebra|대수학의 기본정리]]의 (1)과 같은 진술이고, 이 항목은 그것을 쓰지 않고 감는 수로 증명한다.
:::

:::english
Complex numbers are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in the entry on the modulus; powers $z^k$ as in the entry on powers of a complex number; sums from $0$ as in the entry on finite sums of complex numbers. Complex polynomial functions, their representations, coefficients and end indices are as in the entry on complex polynomial functions, and roots as in the entry on the fundamental theorem of algebra. The open ball $B(0, R)$ and the closed ball $C(0, R)$ are as in the entry on the metric of the complex plane. The path $\eta_1$ going once around the circle is as in the entry on the fundamental group of the circle, regarded as a path in $\mathbb{C}$ with all values in $\mathbb{T} \subseteq \mathbb{C}$. The winding number $W(\gamma, a)$ is as in the entry on winding numbers. For a positive real number $R$, $R\eta_1$ is the path whose value at $t \in [0, 1]$ is $R\eta_1(t)$, and for a function $p : \mathbb{C} \to \mathbb{C}$, $p \circ (R\eta_1)$ is the function whose value at $t$ is $p(R\eta_1(t))$.

Then the following hold.

1. (Fundamental theorem of algebra) A complex polynomial function $p$ that is not constant has a root. That is, there is a complex number $z_0$ with $p(z_0) = 0$.
2. (Winding number on a large circle) Let $p$ be a complex polynomial function with representation $p(z) = \sum_{k=0}^{d} a_k z^k$, $d \ge 1$ and $a_d \ne 0$. Put $C = \sum_{k=0}^{d-1} |a_k|$, and let $R$ be a real number with $R \ge 1$ and $C < |a_d|\,R$. For example, $R = 1 + C|a_d|^{-1}$ works.
   - (i) $p(z) \ne 0$ for every complex number $z$ with $|z| \ge R$. That is, all roots of $p$ lie in the open ball $B(0, R)$.
   - (ii) $p \circ (R\eta_1)$ is a path in $\mathbb{C}$ whose initial and terminal points coincide, $0$ does not lie on its image, and $W(p \circ (R\eta_1), 0) = d$.
   - (iii) $p$ has a root in $B(0, R)$.

Statement (1) is the same as (1) of the fundamental theorem of algebra in the course on complex numbers; this entry proves it with winding numbers without using that entry.
:::

## 직관

차수가 $d$인 다항함수 $p(z) = a_d z^d + (\text{낮은 차의 항})$는 $|z|$가 크면 최고차항 $a_d z^d$가 나머지를 압도합니다. 그래서 큰 원 $|z| = R$을 한 바퀴 돌 때 $p(z)$는 $a_d z^d$에 목줄로 묶인 개처럼 따라다니고, $a_d z^d$가 $0$ 둘레를 $d$번 도는 만큼 $p(z)$도 $d$번 돕니다(목줄 보조정리). 한편 원판 $C(0, R)$ 안에 근이 없다면 원을 중심으로 오므려 가는 동안 $p$의 값이 $0$을 지나지 않으므로 감는 수는 오므린 끝의 상수 경로의 감는 수 $0$과 같아야 합니다. $d \ge 1$이므로 $d \ne 0$이어서, 원판 안에 근이 있습니다. 이 "오므리는" 논법이 [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (3)입니다.

복소수 강의의 증명은 $|p|$의 최솟값을 콤팩트성으로 잡고 그 점이 근임을 달랑베르 보조정리로 보입니다. 이 항목의 증명은 최솟값을 쓰지 않고, 큰 원 위의 감는 수만 계산합니다.

## 증명

:::idea
큰 원 위에서 $|p(z) - a_d z^d| < |a_d z^d|$임을 보여 목줄 보조정리로 $W(p \circ (R\eta_1), 0) = W(a_d (R\eta_1)^d, 0) = d$를 얻고, 원판 위의 근의 판정에 넣습니다.
:::

:::hint
$|z| \ge 1$이고 $k \le d - 1$이면 $|z|^k \le |z|^{d-1}$입니다. 삼각부등식으로 $\bigl|\sum_{k=0}^{d-1} a_k z^k\bigr| \le C|z|^{d-1}$을 얻으십시오.
:::

:::hint
상수함수가 아닌 복소 다항함수는 끝 계수가 $0$이 아니고 끝 번호가 $1$ 이상인 표현을 갖습니다. 그 끝 번호가 감는 수가 됩니다.
:::

:::proof
아래에서 "다항함수 ($n$)"은 [[complex-polynomial-function|복소 다항함수]]의 번호이고, "증가 ($n$)"은 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의, "합 ($n$)"은 [[complex-finite-sum]]의 번호이다(그 (8)에 의해 (1), (4)–(7)은 $0$부터의 합에도 쓴다). "성질 ($n$)"은 [[properties-of-winding-number|감는 수의 성질]]의, "절댓값 ($n$)"은 [[modulus-of-complex-number]]의, "실수의 거듭제곱 ($n$)"은 [[power-of-a-real-number]]의 번호이다. 실수의 $0$부터의 합은 [[series-indexed-from-zero]]의 정의에 의해 [[linearity-and-order-of-finite-sums]]의 (8)로 그 (1), (3)을 쓴다. 실수의 계산과 부등식은 [[real-number-arithmetic]], [[order-properties-of-reals]]로 하고, 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로 다룬다.

**(2)의 준비: 어림.** $|z| \ge 1$인 복소수 $z$에 대하여 $S(z) = \sum_{k=0}^{d-1} a_k z^k$로 두면 다항함수 (2)에 의해 $p(z) = S(z) + a_d z^d$이다. 합 (7)과 절댓값 (3), [[power-of-a-complex-number]]의 (4)에 의해 $|S(z)| \le \sum_{k=0}^{d-1} |a_k|\,|z|^k$이다. $0 \le k \le d - 1$이면 $n = d - 1 - k \ge 0$이고 $1 \le |z|$이므로 실수의 거듭제곱 (6)의 (ii)와 (2)의 (iv)에 의해 $1 = 1^n \le |z|^n$이고, 실수의 거듭제곱 (6)의 (i)과 (2)의 (i)에 의해 $|z|^k \le |z|^k|z|^n = |z|^{d-1}$이다. 절댓값 (1)에 의해 $0 \le |a_k|$이므로 $|a_k|\,|z|^k \le |a_k|\,|z|^{d-1}$이고, 항별 비교와 상수배로
$$
|p(z) - a_d z^d| = |S(z)| \le C\,|z|^{d-1}
$$
이다.

**(2)의 (i).** $|z| \ge R$라 하자. $R \ge 1$이므로 $|z| \ge 1$이다. $0 < |a_d|$(절댓값 (1))이므로 $C < |a_d|R \le |a_d|\,|z|$이다. [[growth-of-complex-polynomial|증가]] (1)의 (i)에 의해
$$
|p(z)| \ge |z|^{d-1}\bigl(|a_d|\,|z| - C\bigr)
$$
이고, $1 \le |z|$이므로 실수의 거듭제곱 (6)의 (i)에 의해 $0 < |z|^{d-1}$이다. 따라서 $0 < |p(z)|$이고 절댓값 (1)에 의해 $p(z) \ne 0$이다. $p(z) = 0$인 $z$는 $|z| < R$, 곧 [[complex-plane-as-metric-space|복소평면의 거리]]의 뜻으로 $z \in B(0, R)$이다.

**(2)의 (ii).** $t \in [0, 1]$에서의 값이 $f(t) = a_d\bigl(R\eta_1(t)\bigr)^d$인 함수 $f$와 $g(t) = p(R\eta_1(t)) - f(t)$인 함수 $g$를 둔다. $\eta_1$은 $\mathbb{C}$의 연속 경로이고 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)과 다항함수 (5), [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $R\eta_1$, $f$, $p \circ (R\eta_1)$, $g$는 연속이다. [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_1$은 $1$에서의 닫힌 연속 경로, 곧 $\eta_1(0) = \eta_1(1)$이므로 이 넷은 모두 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $p \circ (R\eta_1) = f + g$이다.

모든 $t$에서 $|\eta_1(t)| = 1$이므로 절댓값 (3), (5)에 의해 $|R\eta_1(t)| = R \ge 1$이다. 위의 어림을 $z = R\eta_1(t)$에 쓰고 $|z|^d = |z|^{d-1}|z|$(실수의 거듭제곱 (1))와 $0 < |z|^{d-1}$, $C < |a_d|R$를 쓰면
$$
\begin{aligned}
|g(t)| &\le C R^{d-1} \\
&< |a_d|\,R^{d-1}R \\
&= |a_d|\,R^d = |f(t)|
\end{aligned}
$$
이다. 마지막 등호는 절댓값 (3)과 [[power-of-a-complex-number]]의 (4)에 의한 것이다. 따라서 [[dog-on-a-leash|목줄 보조정리]]의 (3)에 의해 $0$은 $f$의 상에도 $f + g$의 상에도 들지 않고 $W(p \circ (R\eta_1), 0) = W(f, 0)$이다.

$W(f, 0)$을 구한다. 거듭제곱의 지수법칙([[power-of-a-complex-number]]의 (3)의 (i), (5))에 의해 $f(t) = c\,\eta_1(t)^d$이고 $c = a_d R^d \ne 0$이다. $\eta_1$의 값은 모두 $\mathbb{T}$에 들어 $0$이 아니므로, 성질 (4)와 (5)의 (ii)에 의해 $\eta_1^d$는 시작점과 끝점이 같고 $0$을 상에 두지 않는 연속 경로이며 $W(\eta_1^d, 0) = d\,W(\eta_1, 0) = d$이다. 성질 (1)을 $\gamma = \eta_1^d$, 점 $0$, 상수배 $c$, 평행이동 $0$에 쓰면 $W(f, 0) = W(c\,\eta_1^d, c \cdot 0 + 0) = W(\eta_1^d, 0) = d$이다. 따라서 $W(p \circ (R\eta_1), 0) = d$이다.

**(2)의 (iii).** $C(0, R)$에 $\mathbb{C}$의 부분공간 위상을 주면 다항함수 (5)와 [[subspace-and-continuity]]의 (2)에 의해 $p$를 $C(0, R)$로 제한한 $q$는 연속이다. [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (3)을 $a = 0$, $r = R$, $f = q$에 쓰면 $q \circ (0 + R\eta_1)$는 $t$에서의 값이 $p(R\eta_1(t))$이므로 $p \circ (R\eta_1)$과 같은 연속 경로이다. (ii)에 의해 $0$은 그 상에 들지 않고 감는 수는 $d \ne 0$($d \ge 1$)이므로, 그 항목의 (3)의 (ii)에 의해 $q(z_0) = 0$인 $z_0 \in B(0, R)$가 있다. 곧 $p(z_0) = 0$이다.

**(1).** $p$가 상수함수가 아니면 증가 (3)의 (ii)에 의해 $p$는 영함수가 아니고 $\deg p \ge 1$이다. 증가 (3)의 (i)에 의해 $p$는 끝 번호가 $d = \deg p \ge 1$이고 끝 계수 $a_d$가 최고차계수, 곧 $0$이 아닌 표현을 갖는다. 그 표현에 대한 $C$로 $R = 1 + C|a_d|^{-1}$을 두면 $C \ge 0$(절댓값 (1)과 항별 비교)이고 $|a_d|^{-1} > 0$이므로 $R \ge 1$이고, $|a_d|R = |a_d| + C > C$이다. 따라서 (2)의 (iii)에 의해 $p$는 근을 갖는다.
:::

## 예시와 반례

:::example[반지름을 정해 근의 자리를 가두기]
$p(z) = 2z^2 + z + 1$이면 $d = 2$, $a_2 = 2$, $C = |1| + |1| = 2$이므로 $R = 1 + 2 \cdot 2^{-1} = 2$로 잡을 수 있습니다. (2)에 의해 $p$의 근은 모두 $B(0, 2)$에 들고, 반지름 $2$인 원을 따라 $p$의 값은 $0$ 둘레를 두 번 돕니다. 실제로 근의 공식으로 근은 $z = (-1 \pm i\sqrt{7})/4$이고, 그 절댓값은 $\sqrt{1 + 7}/4 = \sqrt{2}/2 < 2$입니다.
:::

:::example[작은 원에서는 감는 수가 $0$일 수 있다]
$p(z) = z^2 + 1$을 반지름 $\tfrac{1}{2}$인 원 위에서 봅시다. $f$를 값이 모두 $1$인 상수 연속 경로, $g(t) = \bigl(\tfrac{1}{2}\eta_1(t)\bigr)^2$로 두면 $|g(t)| = \tfrac{1}{4} < 1 = |f(t)|$이므로 [[dog-on-a-leash|목줄 보조정리]]의 (3)과 [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (i)에 의해 $W(p \circ (\tfrac{1}{2}\eta_1), 0) = W(f, 0) = 0$입니다. $p$의 근 $\pm i$는 원판 $C(0, \tfrac{1}{2})$ 밖에 있습니다. (2)의 (ii)는 $R$가 조건 $R \ge 1$, $C < |a_d|R$를 만족할 때만 감는 수가 차수와 같다고 말합니다.
:::

:::counterexample[$R \ge 1$을 빼면 (2)가 깨진다]
$p(z) = z^3 + \tfrac{1}{2}$이면 $C = \tfrac{1}{2}$, $|a_3| = 1$입니다. $R = \tfrac{3}{5}$는 $C < |a_3|R$를 만족하지만 $R < 1$입니다. 반지름 $\tfrac{3}{5}$인 원 위에서 $|z^3| = \tfrac{27}{125} < \tfrac{1}{2}$이므로, 앞의 예시와 같이 상수 $\tfrac{1}{2}$과 비교하면 감는 수는 $0$이고 $3$이 아닙니다. 또 $z^3 = -\tfrac{1}{2}$인 근의 절댓값 $r$는 $r^3 = \tfrac{1}{2}$를 만족하는데 $(\tfrac{3}{5})^3 = \tfrac{27}{125} < \tfrac{1}{2}$이므로 $r > \tfrac{3}{5}$이어서, (2)의 (i)도 성립하지 않습니다. 증명의 어림 $|z|^k \le |z|^{d-1}$이 $|z| \ge 1$을 쓰는 곳입니다.
:::

## 역사와 맥락

대수학의 기본정리는 여러 갈래의 증명이 있습니다. 이 사이트에는 복소수 강의의 [[fundamental-theorem-of-algebra|대수학의 기본정리]](최솟값과 달랑베르 보조정리)가 있고, 이 항목은 Møller 의 강의록처럼 원의 기본군과 감는 수로 증명합니다. 큰 원 위에서 최고차항과 나머지를 나누어 비교하는 발상은 복소해석의 루셰 정리와 편각 원리로 근의 개수를 세는 길과 같습니다.

## 확인 질문

:::check[$p(z) = z^d$($d \ge 1$)에서 (2)의 $C$와 $R$는 무엇이고, 감는 수는 얼마인가?]
$C = 0$이므로 $R \ge 1$인 모든 실수 $R$가 조건을 만족하고, 예를 들어 $R = 1 + 0 = 1$입니다. (2)의 (ii)에 의해 $W(p \circ (R\eta_1), 0) = d$이고, 실제로 $p \circ (R\eta_1) = R^d\eta_1^d$입니다. 유일한 근 $0$은 $B(0, R)$에 듭니다.
:::

:::check[(1)의 가정 "상수함수가 아니다"를 빼면 어떻게 되는가?]
값이 $1$인 상수함수는 복소 다항함수이지만 근이 없습니다. 증명에서는 상수함수가 아니어야 끝 번호 $d \ge 1$인 표현이 있고, 그래야 감는 수 $d$가 $0$이 아닙니다. 영함수는 상수함수이지만 모든 점이 근입니다.
:::
