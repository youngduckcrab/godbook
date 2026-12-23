---
title: 정칙함수열의 후르비츠 정리
title_en: Hurwitz's Theorem on Sequences of Holomorphic Functions
aliases: [후르비츠 정리, 정칙함수열의 극한의 영점, 단사 정칙함수열의 극한, Hurwitz's theorem, zeros of a limit of holomorphic functions]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 정칙함수열이 f 로 국소적으로 고르게 수렴하고 G 에 드는 닫힌 공의 둘레에서 f 가 0 이 아니면, 어떤 번호부터 그 원판 안의 중복도로 센 영점의 개수는 f 의 것과 같다. 따라서 G 가 영역일 때 영점이 없는 정칙함수들의 극한은 영점이 없거나 영함수이고, 단사 정칙함수들의 극한은 단사이거나 상수이다. 증명은 루셰 정리이다."
requires: [locally-uniform-convergence, weierstrass-convergence-theorem, rouche-theorem, number-of-zeros-in-a-disk, zeros-of-holomorphic-functions, identity-theorem, compact-subsets-of-complex-plane, path-in-the-complex-plane, complex-derivative, complex-derivative-rules, zero-derivative-on-a-region, complex-triangle-inequality, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, uniform-convergence-and-complex-valued-integrals, injective-surjective-bijective, complex-number, complex-field, complex-exponential-function, addition-law-of-complex-exponential, fundamental-theorem-of-algebra]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.3 소절 Hurwitz's theorem, Theorem 5.4.6 과 그 증명, Example 5.4.7 (p.142), Example 5.4.8, Corollary 5.4.9, Exercise 5.4.14, Exercise 5.4.15, Exercise 5.4.16 (p.143), Exercise 5.4.17, Exercise 5.4.19, Exercise 5.4.20 (p.144)"
    checked: original
    note: "출처 Theorem 5.4.6 은 0 과 호몰로그이고 감는 수가 0 또는 1 인 사이클 Γ 로 둘러싸인 집합 V 에서, 'f has no zeros on Γ' 이면 어떤 N 부터 f_n 과 f 의 중복도로 센 영점의 개수가 같다고 진술한다. 이 항목의 (1)은 Γ 를 원 경로로 좁힌 것이고, 증명의 길(원 위에서 |f| 의 최솟값, 고른 수렴, 루셰 정리)은 출처와 같다. (5)는 정리 뒤의 문단(p.143)이 말하는 'a small disc' 의 꼴이다. (3)은 출처 Corollary 5.4.9 이고, 출처는 서로 만나지 않는 두 원판에서 f_n − w 의 영점을 하나씩 찾는데 이 항목은 h_n = f_n − f_n(z₁) 을 써서 z₂ 둘레의 원판 하나만 본다. (2)는 출처 Exercise 5.4.14 의 진술이다. 예시 '지수함수의 부분합'은 출처 Example 5.4.7(코사인의 부분합의 영점의 개수)과 발상이 같고, 반례 '원 위에 영점이 있을 때'는 정리의 증명 뒤의 문단(z − 1 로 가는 두 열)과 발상이 같다. 출처 Example 5.4.8 은 실함수에서 정리가 성립하지 않는 예 x² + 1/n 을 들고, 확인 질문 '실함수의 열에서도 (3)이 성립하는가?'는 단사에 대해 같은 것을 묻는다. Exercise 5.4.17 은 상수가 아닌 극한 f 가 z₀ 에서 갖는 값을 큰 번호의 f_n 이 z₀ 로 가는 점들에서 갖는다는 것을 보이라고 하는데, 이 항목의 (5)를 f − f(z₀) 에 쓴 것과 닿아 있다. Exercise 5.4.15 의 a)는 각 원판에서 f_n 의 영점의 개수가 한없이 커지면 극한이 영함수라는 것이고, Exercise 5.4.16 은 모든 f_n 의 영점이 실수이면 영함수가 아닌 극한의 영점도 실수라는 것이다. 둘 다 (1)이나 (5)에서 나온다. Exercise 5.4.19 의 a)는 상수로 수렴하는 원판의 자기동형의 열을 찾는 문제로, (3)과 (4)의 '상수' 인 경우이다. Exercise 5.4.20 은 국소적으로 고르게 수렴하는 실함수열에서 영점의 개수가 극한과 다른 예를 다룬다."
  - ref: isabelle-hol-complex-analysis
    loc: "Hurwitz_no_zeros, Great_Picard.thy:1003–1163; Hurwitz_injective, Great_Picard.thy:1165–1222"
    checked: original
    note: "(2)와 (3)의 형식 증명이다. 두 진술 모두 극한 g 가 상수가 아니라고 가정하고, 영점이 없다는 것과 단사라는 것을 결론으로 한다. Hurwitz_injective 의 증명은 S 에서 한 점 z1 을 뺀 집합에서 함수열 F_n(z) − F_n(z1) 에 Hurwitz_no_zeros 를 쓴다. 이 항목의 (3)의 증명도 같은 함수열을 쓰지만, 한 점을 뺀 집합이 연결이라는 것 대신 z₁ 이 들지 않는 작은 원판을 쓴다."
  - ref: qu-univalent-functions
    loc: "1.1절, Theorem 1.1.2, Theorem 1.1.3, p.6"
    checked: original
    note: "출처는 두 정리를 증명 없이 적고 다른 책을 가리킨다. Theorem 1.1.2 는 'every zero of the limit function f' 가 f_n 의 영점들의 집적점이라고 진술하는데, f 가 영함수인 경우를 따로 적지 않는다. 이 항목의 예시 '영점이 없는 함수들이 영함수로 가는 열'이 그 경우이다. Theorem 1.1.3 은 이 항목의 (3)과 같은 진술이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이고, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 영점과 그 중복도, 영점의 분류의 (나)는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 중복도로 센 영점의 개수 $N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이다. 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]], 단사는 [[injective-surjective-bijective|단사함수]]의 것이다. 함수 $f : G \to \mathbb{C}$가 **상수**라는 것은 $G$의 모든 $z$, $z'$에서 $f(z) = f(z')$이라는 뜻이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고, $(f_n)$은 정칙함수 $f_n : G \to \mathbb{C}$의 열이며, $(f_n)$이 $f : G \to \mathbb{C}$로 국소적으로 고르게 수렴한다고 하자. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $f$는 정칙함수이다.

1. (**후르비츠 정리**) $a$가 복소수, $r$이 양의 실수이고 $C(a, r) \subseteq G$이며, $|z - a| = r$인 모든 $z$에서 $f(z) \ne 0$이라 하자. 그러면 자연수 $N_0$이 있어, $n \ge N_0$인 모든 자연수 $n$에서 다음이 성립한다. $|z - a| = r$인 모든 $z$에서 $f_n(z) \ne 0$이고
   $$
   N(f_n; a, r) = N(f; a, r)
   $$
   이다.
2. (영점이 없는 함수들의 극한) $G$가 영역이고 모든 $f_n$이 $G$에서 영점을 갖지 않는다고 하자. 그러면 $f$는 $G$에서 영점을 갖지 않거나, $G$의 모든 $z$에서 $f(z) = 0$이다.
3. (**단사인 함수들의 극한**) $G$가 영역이고 모든 $f_n$이 단사이면, $f$는 단사이거나 상수이다.
4. (값의 범위) $G$가 영역이고 $H \subseteq \mathbb{C}$이며 모든 $n$과 $G$의 모든 $z$에서 $f_n(z) \in H$라 하자. 그러면 $G$의 모든 $z$에서 $f(z) \in H$이거나, $f$는 상수이다. $H$는 열린집합이 아니어도 된다.
5. (영점 하나의 둘레) $p \in G$가 $f$의 영점이고 $p$에서 (나)가 성립하며 그 중복도가 $m$이라 하자. 그러면 실수 $\rho > 0$이 있어, $0 < r < \rho$인 모든 실수 $r$에서 $C(p, r) \subseteq G$이고, 자연수 $N_0$($r$에 따라 달라도 된다)이 있어 $n \ge N_0$인 모든 자연수 $n$에서 $N(f_n; p, r) = m$이다. 특히 그런 $n$에서 $f_n$은 $B(p, r)$에 영점을 갖는다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative, and regions are those of the entry on regions and functions with zero derivative. Zeros, their multiplicities, and alternative (b) of the classification of zeros are those of the entry on zeros of holomorphic functions, and the number $N(f; a, r)$ of zeros counted with multiplicity is that of the entry on the number of zeros in a disk. Locally uniform convergence is that of the entry on locally uniform convergence, and injectivity that of the entry on injections, surjections and bijections. A function $f : G \to \mathbb{C}$ is **constant** when $f(z) = f(z')$ for all $z$, $z'$ in $G$.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $(f_n)$ is a sequence of holomorphic functions $f_n : G \to \mathbb{C}$, and $(f_n)$ converges locally uniformly to $f : G \to \mathbb{C}$. By (1) of the entry on the Weierstrass theorem for sequences of holomorphic functions, $f$ is holomorphic.

1. (**Hurwitz's theorem**) Let $a$ be a complex number and $r$ a positive real with $C(a, r) \subseteq G$, and suppose $f(z) \ne 0$ for every $z$ with $|z - a| = r$. Then there is a natural number $N_0$ such that for every natural number $n \ge N_0$ the following holds: $f_n(z) \ne 0$ for every $z$ with $|z - a| = r$, and
   $$
   N(f_n; a, r) = N(f; a, r).
   $$
2. (Limits of functions without zeros) Suppose $G$ is a region and no $f_n$ has a zero in $G$. Then $f$ has no zero in $G$, or $f(z) = 0$ for all $z$ in $G$.
3. (**Limits of injective functions**) If $G$ is a region and every $f_n$ is injective, then $f$ is injective or constant.
4. (Range of values) Suppose $G$ is a region, $H \subseteq \mathbb{C}$, and $f_n(z) \in H$ for all $n$ and all $z$ in $G$. Then $f(z) \in H$ for all $z$ in $G$, or $f$ is constant. $H$ need not be open.
5. (Around one zero) Let $p \in G$ be a zero of $f$ at which (b) holds, with multiplicity $m$. Then there is a real $\rho > 0$ such that for every real $r$ with $0 < r < \rho$ we have $C(p, r) \subseteq G$, and there is a natural number $N_0$ (which may depend on $r$) such that $N(f_n; p, r) = m$ for every natural number $n \ge N_0$. In particular, for such $n$ the function $f_n$ has a zero in $B(p, r)$.
:::

## 직관

영함수가 아닌 정칙함수를 조금 흔들면 영점의 자리는 조금 움직이지만, 영점이 원판 한가운데에서 갑자기 생기거나 사라지지는 않습니다. 영점의 개수가 바뀌려면 영점이 원판의 둘레를 지나가야 합니다. (1)은 이 말을 함수열로 옮긴 것입니다. 극한 $f$가 둘레에서 $0$이 아니면 $|f|$는 둘레에서 어떤 양수 $\mu$ 이상이고, $n$이 크면 $f_n$과 $f$의 차이가 둘레에서 $\mu$보다 작습니다. 그러면 루셰 정리가 두 함수의 영점의 개수가 같다고 말해 줍니다.

(2)와 (3)은 (1)을 거꾸로 읽은 것입니다. $f$가 영함수가 아닌데 영점 $p$를 가지면 $p$ 둘레의 작은 원판에서 $f$의 영점의 개수는 $1$ 이상이고, 그러면 큰 $n$의 $f_n$도 거기에 영점을 가져야 합니다. (3)에서는 "$f(z_1) = f(z_2)$"를 "$z_2$가 $f - f(z_1)$의 영점이다"로 바꿔 읽습니다.

두 결론에는 모두 "또는"이 붙어 있습니다. 극한이 상수가 되면 영점이 고립되어 있다는 사실을 쓸 수 없고, 실제로 $z/n$처럼 단사인 함수들이 상수 $0$으로 가기도 합니다.

## 증명

"국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]], "개수 (n)"은 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]], "콤팩트 (n)"은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 번호입니다. (1), (5), (2), (3), (4)의 차례로 보입니다.

:::idea
(1)은 원 위에서 $|f|$의 최솟값 $\mu$를 잡고, $|f_n - f| < \mu$인 $n$에서 루셰 정리를 $f$와 $f_n - f$에 쓴다. (5)는 $p$가 고립된 영점이라는 것과 (1)을 합친 것이다. (2)와 (3)은 (5)와 어긋남을 보인다.
:::

:::hint
(3)에서 $f(z_1) = f(z_2)$이고 $z_1 \ne z_2$이면 $h_n(z) = f_n(z) - f_n(z_1)$의 열을 보세요. $z_1$이 들지 않는 $z_2$ 둘레의 원판에 $h_n$의 영점이 있으면 $f_n$은 단사가 아닙니다.
:::

:::proof
**1의 증명.** $S = \{z \in \mathbb{C} : |z - a| = r\}$로 두자. $S \subseteq C(a, r) \subseteq G$이다. [[path-in-the-complex-plane|경로]]의 (3)과 (1)에 의해 $S$는 원 경로 $\gamma_{a,r}$의 상이고, $\mathbb{C}$의 공집합이 아닌 콤팩트 부분집합이다. $f$는 정칙함수이므로 [[complex-derivative|복소 미분]]의 (3)에 의해 연속이고, 콤팩트 (4)의 (ii)에 의해 $S$의 모든 $z$에서 $|f(c)| \le |f(z)|$인 $c \in S$가 있다. $\mu = |f(c)|$로 두면 $f(c) \ne 0$이므로 $\mu > 0$이다.

콤팩트 (2)에 의해 $C(a, r)$는 $\mathbb{C}$의 콤팩트 부분집합이고 $G$의 부분집합이므로, 국소 (2)에 의해 $(f_n)$은 $C(a, r)$ 위에서 고르게 수렴한다. 따라서 자연수 $N_0$이 있어 $n \ge N_0$인 모든 $n$과 $C(a, r)$의 모든 $z$에서 $|f_n(z) - f(z)| < \mu$이다.

$n \ge N_0$이라 하자. $z$에서의 값이 $f_n(z) - f(z)$인 함수 $g : G \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정칙함수이고, $S$의 모든 $z$에서 $|g(z)| < \mu \le |f(z)|$이다. [[rouche-theorem|루셰 정리]]의 (2)를 $f$와 $g$에 쓰면, $f + g = f_n$이므로 $S$의 모든 $z$에서 $f_n(z) \ne 0$이고 $N(f_n; a, r) = N(f; a, r)$이다.

**5의 증명.** [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해, $B(p, \rho) \subseteq G$이고 $0 < |z - p| < \rho$인 모든 $z$에서 $f(z) \ne 0$인 실수 $\rho > 0$이 있다. $0 < r < \rho$라 하자. $C(p, r) \subseteq B(p, \rho) \subseteq G$이고, $C(p, r)$에 있는 $f$의 영점은 $p$ 하나이다. $p$에서 (나)가 성립하므로 $N(f; p, r)$가 정해지고, 개수 (1)에 의해 그 값은 $p$의 중복도 $m$이다. $|z - p| = r$인 $z$에서는 $f(z) \ne 0$이므로 (1)에 의해 자연수 $N_0$이 있어 $n \ge N_0$인 모든 $n$에서 $N(f_n; p, r) = m$이다. $m \ge 1$이므로 개수 (2)의 (i)에 의해 그런 $f_n$은 $B(p, r)$에 영점을 갖는다.

**2의 증명.** $f$가 영점 $p \in G$를 갖고, $f(w) \ne 0$인 $w \in G$도 있다고 하자. $G$가 영역이므로 [[identity-theorem|일치 정리]]의 (4)에 의해 $p$에서 (나)가 성립한다. (5)에서 $r = \rho/2$로 두면 $B(p, r)$에 영점을 갖는 $f_n$이 있다. 이것은 $f_n$이 $G$에서 영점을 갖지 않는다는 가정에 모순이다. 따라서 $f$가 영점을 가지면 $G$의 모든 $z$에서 $f(z) = 0$이다.

**3의 증명.** $f$가 단사가 아니라고 하자. 그러면 $z_1 \ne z_2$이고 $f(z_1) = f(z_2)$인 $z_1, z_2 \in G$가 있다. $f$가 상수가 아니라고 가정하고 모순을 보인다.

$h_n(z) = f_n(z) - f_n(z_1)$, $h(z) = f(z) - f(z_1)$로 $h_n, h : G \to \mathbb{C}$를 정한다. 상수함수는 정칙함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $h_n$은 정칙함수이다. $(h_n)$은 $h$로 국소적으로 고르게 수렴한다. 실제로 $b \in G$이고 $B(b, s) \subseteq G$ 위에서 $(f_n)$이 고르게 수렴한다고 하자. $\varepsilon > 0$이면 $B(b, s)$의 모든 $z$에서 $|f_n(z) - f(z)| < \varepsilon/2$가 되는 번호가 있고, 국소 (1)에 의해 $(f_n(z_1))$이 $f(z_1)$로 수렴하므로 $|f_n(z_1) - f(z_1)| < \varepsilon/2$가 되는 번호가 있다. 두 번호의 큰 쪽부터 $B(b, s)$의 모든 $z$에서
$$
\begin{aligned}
&|h_n(z) - h(z)| \\
&\quad \le |f_n(z) - f(z)| \\
&\qquad + |f_n(z_1) - f(z_1)| \\
&\quad < \varepsilon
\end{aligned}
$$
이다([[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)).

$f$가 상수가 아니므로 $h(w) \ne 0$인 $w \in G$가 있다. 그렇지 않으면 $f$의 값이 모두 $f(z_1)$이기 때문이다. $h(z_2) = 0$이고 $G$는 영역이므로 [[identity-theorem|일치 정리]]의 (4)에 의해 $h$의 영점 $z_2$에서 (나)가 성립한다. (5)를 $(h_n)$과 $h$, $p = z_2$에 써서 $\rho$를 얻고, $r < \rho$이고 $r < |z_1 - z_2|$인 실수 $r > 0$을 잡는다. (5)에 의해 $h_n$이 $B(z_2, r)$에 영점 $z'$을 갖는 $n$이 있다. $|z' - z_2| < r < |z_1 - z_2|$이므로 $z' \ne z_1$이고, $h_n(z') = 0$이므로 $f_n(z') = f_n(z_1)$이다. 이것은 $f_n$이 단사라는 가정에 모순이다.

**4의 증명.** $f(z_0) \notin H$인 $z_0 \in G$가 있다고 하고 $w = f(z_0)$으로 두자. $z$에서의 값이 $f_n(z) - w$, $f(z) - w$인 함수 $G \to \mathbb{C}$를 $k_n$, $k$라 하면 $k_n$은 정칙함수이고, $|k_n(z) - k(z)| = |f_n(z) - f(z)|$이므로 $(k_n)$은 $k$로 국소적으로 고르게 수렴한다. $f_n(z) \in H$이고 $w \notin H$이므로 $k_n$은 영점을 갖지 않는다. $k(z_0) = 0$이므로 (2)에 의해 $G$의 모든 $z$에서 $k(z) = 0$, 곧 $f(z) = w$이다. 따라서 $f$는 상수이다.
:::

## 예시와 반례

:::example[지수함수의 부분합]
$S_n(z) = \sum_{k=0}^{n} z^k/k!$로 정한 다항함수의 열을 $G = \mathbb{C}$에서 봅시다. $R > 0$이고 $|z| \le R$이면 $|z^k/k!| \le R^k/k!$이고 오른쪽을 항으로 하는 급수는 $\exp(R)$로 수렴하므로([[complex-exponential-function|복소 지수함수]]의 (1)), [[uniform-convergence-and-complex-valued-integrals|복소 M 판정법]]의 (3)의 (iv)에 의해 $(S_n)$은 $C(0, R)$ 위에서 $\exp$로 고르게 수렴합니다. 점 $b$마다 $B(b, 1) \subseteq C(0, |b| + 1)$이므로 이 수렴은 국소적으로 고릅니다.

$\exp$에는 영점이 없습니다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)). 그래서 (1)에 의해 $R$이 아무리 커도 어떤 번호부터 $S_n$은 $C(0, R)$에 영점을 갖지 않습니다. $n \ge 1$이면 $S_n$은 $n$차 다항함수여서 [[fundamental-theorem-of-algebra|대수학의 기본정리]]에 의해 영점을 갖는데, 그 번호부터는 영점이 모두 $C(0, R)$ 밖에 있습니다. 예를 들어 $S_1$의 영점은 $-1$이고 $S_2$의 영점은 $-1 + i$와 $-1 - i$입니다.
:::

:::example[영점이 없는 함수들이 영함수로 가는 열]
$G = \mathbb{C}$에서 $f_n(z) = \exp(z)/n$으로 정합시다. 모든 $f_n$은 영점을 갖지 않습니다. $B(b, 1)$의 점 $z$에서 $|f_n(z)| = \exp(\operatorname{Re} z)/n \le \exp(|b| + 1)/n$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) 이 열은 값이 $0$인 함수로 국소적으로 고르게 수렴합니다. (2)의 둘째 경우가 실제로 일어나는 것입니다. (3)의 둘째 경우의 예는 $f_n(z) = z/n$입니다. 모든 $f_n$이 단사이고 극한은 상수 $0$입니다.
:::

:::counterexample[원 위에 영점이 있을 때]
$G = \mathbb{C}$에서 $f_n(z) = z - i\bigl(1 + (-1)^n/n\bigr)$, $f(z) = z - i$로 정합시다. $|f_n(z) - f(z)| = 1/n$이므로 $(f_n)$은 $f$로 고르게 수렴합니다. $f$의 영점 $i$는 원 $|z| = 1$ 위에 있어서 (1)의 가정이 $C(0, 1)$에서 성립하지 않습니다. $f_n$의 영점은 $i\bigl(1 + (-1)^n/n\bigr)$ 하나이고 중복도는 $1$입니다. $n$이 짝수이면 그 절댓값은 $1 + 1/n > 1$이므로 $N(f_n; 0, 1) = 0$이고, $n$이 홀수이면 $1 - 1/n < 1$이므로 $N(f_n; 0, 1) = 1$입니다. 개수가 끝까지 $0$과 $1$ 사이를 오갑니다.
:::

:::counterexample[영역이 아닌 열린집합]
$G = B(0, 1) \cup B(3, 1)$로 두고, $B(0, 1)$에서는 $f_n(z) = z/n$, $B(3, 1)$에서는 $f_n(z) = z$로 정합시다. 두 원판은 서로 만나지 않으므로 $f_n$은 $G$ 위의 정칙함수입니다([[complex-derivative|복소 미분]]의 (4)의 (ii)). $f_n$의 값은 $B(0, 1)$에서는 $B(0, 1)$에, $B(3, 1)$에서는 $B(3, 1)$에 들고 각 원판에서 단사이므로 $f_n$은 단사입니다. 극한 $f$는 $B(0, 1)$에서 $0$이고 $B(3, 1)$에서 $f(z) = z$입니다. $f$는 단사도 아니고 상수도 아닙니다. $f_n$을 $B(0, 1)$에서만 상수 $1/n$으로 바꾸면, 영점이 없는 함수들의 극한이 영점을 가지면서 영함수가 아닌 열이 됩니다.
:::

## 확인 질문

:::check[실함수의 열에서도 (3)이 성립하는가?]
그렇지 않습니다. 실수 $x$에서 $g_n(x) = \max\{x, 0\} + x/n$으로 정하면 $x < y$일 때 $g_n(x) < g_n(y)$이므로 $g_n$은 단사이고 연속입니다. $[-R, R]$에서 $|g_n(x) - \max\{x, 0\}| \le R/n$이므로 $(g_n)$은 유계인 구간마다 $\max\{x, 0\}$으로 고르게 수렴합니다. 이 극한은 $x \le 0$에서 모두 $0$이므로 단사가 아니고, $1$에서 $1$이므로 상수도 아닙니다. (3)은 정칙함수의 영점이 고립되어 있다는 것과 루셰 정리를 씁니다.
:::

:::check[$f_n : B(0, 1) \to \mathbb{C}$가 모두 단사인 정칙함수이고 $f_n'(0) = 1$이며 $(f_n)$이 $f$로 국소적으로 고르게 수렴하면, $f$는 단사인가?]
그렇습니다. $B(0, 1)$은 영역이므로 (3)에 의해 $f$는 단사이거나 상수입니다. [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (2)에 의해 $f'(0)$은 $f_n'(0) = 1$의 극한이므로 $f'(0) = 1$입니다. 상수함수의 미분계수는 $0$이므로 $f$는 상수가 아닙니다.
:::

:::check[(4)에서 $H$가 닫힌집합이면 "또는 상수"가 필요한가?]
필요하지 않습니다. 점 $z$마다 $f(z)$는 $H$의 수열 $(f_n(z))$의 극한이므로, $H$가 닫힌집합이면 $f(z) \in H$입니다. (4)가 새로 말해 주는 것은 $H$가 닫힌집합이 아닐 때입니다. 예를 들어 모든 $f_n$의 값이 $B(0, 1)$에 들면 극한의 값은 우선 $|f(z)| \le 1$까지만 알 수 있는데, $f$가 상수가 아니면 (4)에 의해 $|f(z)| < 1$입니다.
:::
