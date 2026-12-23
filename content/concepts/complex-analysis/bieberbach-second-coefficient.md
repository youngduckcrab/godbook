---
title: 단엽함수의 둘째 계수
title_en: Bieberbach's Bound for the Second Coefficient
aliases: [단엽함수, 정규화한 단엽함수, 비버바흐의 정리, 둘째 계수의 어림, univalent function, schlicht function, "Bieberbach's theorem"]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판에서 단사인 정칙함수를 중심의 값이 0, 중심의 미분계수가 1 이 되게 맞추면, 멱급수의 둘째 계수의 절댓값은 2 이하이다. 등호는 쾨베 함수와 그것을 돌린 것에서만 성립한다. f(z²) 의 제곱근도 단사이므로 그 역수에 면적 정리를 쓴다."
requires: [biholomorphic-function, elementary-biholomorphic-maps, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, open-set-in-metric-space, complex-plane-as-metric-space, injective-surjective-bijective, complex-derivative, holomorphic-functions-have-power-series, injective-holomorphic-function, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, taylor-coefficients-of-complex-power-series, complex-power-series-is-holomorphic, riemann-removable-singularity-theorem, simply-connected-regions-examples, holomorphic-logarithm-and-roots, area-theorem, nth-roots-of-complex-numbers]
proof: full
sources:
  - ref: qu-univalent-functions
    loc: "Definition 1.1.1 (p.6), Definition 1.2.1 과 쾨베 함수 (p.8), Elementary transformations (i)–(vii) (p.9–10), 클래스 S 에서 클래스 Σ 로 옮기는 변환 (p.11), Theorem 1.3.6 (Bieberbach's Theorem) (p.18), Theorem 2.1.1 (p.22)"
    checked: original
    note: "단엽함수의 정의와 정규화는 출처의 것이다(출처의 클래스 S). Theorem 1.3.6 은 진술만 있고 증명은 다른 책에 넘기며, 부등식의 a₂ 자리에 a_n 이 인쇄되어 있다. (2)의 (i), (ii), (iii)은 차례로 출처의 변환 (ii), (iii), (i)이고, (vii) 제곱근 변환은 이름만 나온다. Theorem 2.1.1 이 비고 '다른 계수'에서 말하는 모든 계수의 어림이다. p.11 은 1/f(1/z) = z − a₂ + (a₂² − a₃)z⁻¹ + … 으로 클래스 S 의 함수를 클래스 Σ 의 함수로 옮기며, 확인 질문 '$1/f$에 면적 정리를 바로 쓰면 무엇을 얻습니까?'가 이 함수에서 시작한다."
  - ref: fornaess-complex-dynamics
    loc: "Corollary 3.14 와 증명 (p.33)"
    checked: original
    note: "f(z²) 의 제곱근이 홀함수이고 단사라는 것을 보인 뒤 그 역수에 면적 정리를 쓰는 길은 출처의 것이다. 출처는 f(z) 가 'unitary' 라고 적지만 증명에서 쓰는 것은 단엽이다. 등호의 경우는 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 쾨베 함수 $\mathsf{k}$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 열린집합은 [[open-set-in-metric-space]], 열린 공 $B(p, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 중심이 $0$인 멱급수 전개의 계수는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)의 것이다.

**단엽함수.** $\mathbb{C}$의 열린집합 위의 단사인 정칙함수를 **단엽함수**(univalent function)라고도 한다. 새 개념이 아니라 이 분야의 책이 쓰는 다른 이름이다.

**정규화한 단엽함수.** 단엽함수 $f : \mathbb{D} \to \mathbb{C}$가 $f(0) = 0$이고 $f'(0) = 1$일 때 **정규화한 단엽함수**(normalized univalent function)라 한다. 그 중심이 $0$인 멱급수 전개의 계수를 $(a_n)_{n \ge 0}$이라 하면 $a_0 = 0$, $a_1 = 1$이므로, $\mathbb{D}$의 모든 $z$에서
$$
f(z) = z + a_2z^2 + a_3z^3 + \cdots
$$
이다. $a_2 = f''(0)/2$를 $f$의 **둘째 계수**라 한다.

**돌린 쾨베 함수.** $|\lambda| = 1$인 복소수 $\lambda$에 대하여, $z \in \mathbb{D}$에서의 값이
$$
\mathsf{k}_\lambda(z) = \lambda^{-1}\mathsf{k}(\lambda z) = \frac{z}{(1 - \lambda z)^2}
$$
인 함수 $\mathsf{k}_\lambda : \mathbb{D} \to \mathbb{C}$를 $\lambda$로 돌린 쾨베 함수라 한다. $\mathsf{k}_1 = \mathsf{k}$이다.

다음이 성립한다. (3)–(5)에서 $f$는 정규화한 단엽함수이고 $a_2$는 그 둘째 계수이다.

1. (정규화하기) $p \in \mathbb{C}$, $R > 0$이고 $F : B(p, R) \to \mathbb{C}$가 단엽함수이면 $F'(p) \ne 0$이고, $z \in \mathbb{D}$에서의 값이
   $$
   \frac{F(p + Rz) - F(p)}{R\,F'(p)}
   $$
   인 함수는 정규화한 단엽함수이다. 그 둘째 계수는 $\dfrac{R\,F''(p)}{2F'(p)}$이다.
2. (만드는 법) $f$가 정규화한 단엽함수이고 그 계수가 $(a_n)_{n \ge 0}$이면 다음 함수도 정규화한 단엽함수이다.
   - (i) $|\lambda| = 1$일 때 $z$에서의 값이 $\lambda^{-1}f(\lambda z)$인 함수. $n \ge 1$에서 그 $n$번째 계수는 $\lambda^{n-1}a_n$이다. 특히 $\mathsf{k}_\lambda$는 정규화한 단엽함수이고, $n \ge 1$에서 $n$번째 계수가 $n\lambda^{n-1}$이다.
   - (ii) $0 < r \le 1$일 때 $z$에서의 값이 $r^{-1}f(rz)$인 함수. $n \ge 1$에서 그 $n$번째 계수는 $r^{n-1}a_n$이다.
   - (iii) $z$에서의 값이 $\overline{f(\overline{z})}$인 함수. 그 $n$번째 계수는 $\overline{a_n}$이다.
3. (**제곱근 변환**) $\mathbb{D}$의 모든 $z$에서 $q(z)^2 = f(z^2)$인 정규화한 단엽함수 $q$가 정확히 하나 있다. $q$는 홀함수, 곧 $\mathbb{D}$의 모든 $z$에서 $q(-z) = -q(z)$이고, $q$의 둘째 계수는 $0$, 셋째 계수는 $a_2/2$이다.
4. (**비버바흐의 부등식**) $|a_2| \le 2$이다.
5. (**등호**) $|a_2| = 2$인 것은 정확히 $|\lambda| = 1$인 어떤 복소수 $\lambda$에서 $f = \mathsf{k}_\lambda$일 때이다. 이때 $\lambda = a_2/2$이다.
:::

:::english
An injective holomorphic function on an open subset of $\mathbb{C}$ is also called a **univalent function**. A univalent $f : \mathbb{D} \to \mathbb{C}$ with $f(0) = 0$ and $f'(0) = 1$ is called a **normalized univalent function**; then $f(z) = z + a_2z^2 + a_3z^3 + \cdots$, and $a_2 = f''(0)/2$ is its **second coefficient**. For $|\lambda| = 1$ let $\mathsf{k}_\lambda(z) = \lambda^{-1}\mathsf{k}(\lambda z) = z/(1 - \lambda z)^2$, a rotation of the Koebe function $\mathsf{k}$.

1. If $F : B(p, R) \to \mathbb{C}$ is univalent, then $F'(p) \ne 0$ and the function on $\mathbb{D}$ with value $(F(p + Rz) - F(p))/(R F'(p))$ at $z$ is a normalized univalent function with second coefficient $RF''(p)/(2F'(p))$.
2. If $f$ is a normalized univalent function with coefficients $(a_n)$, so are: (i) $\lambda^{-1}f(\lambda z)$ for $|\lambda| = 1$, with coefficients $\lambda^{n-1}a_n$ for $n \ge 1$; in particular $\mathsf{k}_\lambda$, with coefficients $n\lambda^{n-1}$; (ii) $r^{-1}f(rz)$ for $0 < r \le 1$, with coefficients $r^{n-1}a_n$; (iii) $\overline{f(\overline z)}$, with coefficients $\overline{a_n}$.
3. (**Square-root transformation**) There is exactly one normalized univalent function $q$ with $q(z)^2 = f(z^2)$ on $\mathbb{D}$. It is odd, its second coefficient is $0$ and its third coefficient is $a_2/2$.
4. (**Bieberbach's inequality**) $|a_2| \le 2$.
5. (**Equality**) $|a_2| = 2$ exactly when $f = \mathsf{k}_\lambda$ for some $\lambda$ with $|\lambda| = 1$; then $\lambda = a_2/2$.
:::

## 직관

원판을 단사로 옮기는 정칙함수를 비교하려면 먼저 자리와 크기를 맞춰야 합니다. 상을 평행이동하고 돌리고 늘이는 것은 단사인지와 상관없으므로, 중심이 $0$으로 가고 중심에서의 배율이 정확히 $1$이 되게 맞춥니다. 그러고 나면 $f(z) = z + a_2z^2 + \cdots$에서 처음으로 자유로운 수가 $a_2$입니다. $a_2$는 함수가 중심에서 일차함수와 달라지기 시작하는 정도입니다. 단사이려면 이 휨이 너무 클 수 없다는 것이 이 정리입니다.

한도는 $2$이고, 거기에 닿는 것은 쾨베 함수입니다. 쾨베 함수의 상은 평면에서 반직선 하나만 뺀 것이라, 단사를 지키면서 더 크게 벌릴 자리가 남지 않은 모양입니다.

증명의 재료는 면적 정리 하나입니다. 면적 정리가 말하는 것은 $1/z$로 시작하는 함수의 계수인데, $1/f$에 바로 쓰면 $1/z - a_2 + \cdots$가 되어 $a_2$가 제한이 없는 상수항 자리에 갑니다. 그래서 먼저 $f(z^2)$의 제곱근을 잡습니다. $z + (a_2/2)z^3 + \cdots$의 역수는 $1/z - (a_2/2)z + \cdots$이고, 이번에는 $a_2/2$가 제한을 받는 $z$의 자리에 있습니다.

## 증명

:::idea
$f(z^2) = z^2P(z)$에서 $P$는 영점이 없으므로 원판 위에 정칙 제곱근이 있다. 이것으로 만든 $q$가 홀함수라는 것에서 단사가 나온다. $1/q$에 면적 정리의 (2)를 쓰면 (4)이고, 등호의 경우에 (3)을 쓰면 $q$가 식으로 정해진다.
:::

:::hint
$q(z) = q(w)$이면 $z^2 = w^2$이다. $w = -z$인 경우를 홀함수라는 것으로 없앤다.
:::

:::hint
등호이면 $1/q(z) = 1/z - \lambda z$ 꼴이다. $q(z)^2 = f(z^2)$에 넣고 $w = z^2$으로 읽는다.
:::

:::proof
**(1).** [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 $F'(p) \ne 0$이다. $z \in \mathbb{D}$이면 $p + Rz \in B(p, R)$이고, 일차함수와 단사인 정칙함수를 합성한 것이므로 주어진 함수는 단사인 정칙함수이다. 이것을 $f$라 하면 $f(0) = 0$이고 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (5))에 의해 $f'(z) = F'(p + Rz)/F'(p)$, $f''(z) = RF''(p + Rz)/F'(p)$이다. $z = 0$을 넣으면 $f'(0) = 1$이고 둘째 계수는 $f''(0)/2$이다([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (2)).

**(2).** 세 함수의 단사와 $0$에서의 값은 바로 확인된다. (i)과 (ii)는 $f$의 멱급수에 $\lambda z$, $rz$를 넣고 $\lambda^{-1}$, $r^{-1}$을 곱한 것이므로, 계수의 유일성([[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii))에 의해 계수가 진술과 같고 첫째 계수는 $1$이다. (iii)은 $\mathbb{D}$의 모든 $z$에서
$$
\overline{f(\overline{z})} = \sum_{n=0}^{\infty} \overline{a_n}\,z^n
$$
이므로([[complex-conjugate|켤레복소수]]를 잡는 것은 합과 곱과 극한을 보존한다) 멱급수로 나타나는 정칙함수이고 계수는 $\overline{a_n}$이다. $\mathsf{k}$는 기본 함수가 주는 쌍정칙 함수의 (5)의 (ii), (iii)에 의해 정규화한 단엽함수이고, $|z| < 1$에서 $\sum_{n=0}^{\infty} z^n = 1/(1 - z)$를 항별로 미분하고 $z$를 곱하면 $\mathsf{k}(z) = \sum_{n=1}^{\infty} nz^n$이므로([[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]) 계수가 $n$이다.

**(3).** $f(0) = 0$이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $\mathbb{D}$의 모든 $z$에서 $f(z) = z\,p(z)$인 정칙함수 $p : \mathbb{D} \to \mathbb{C}$가 있고 $p(0) = f'(0) = 1$이다. $z \ne 0$이면 $f$가 단사이므로 $f(z) \ne f(0) = 0$이고 $p(z) \ne 0$이다. $z$에서의 값이 $P(z) = p(z^2)$인 함수 $P : \mathbb{D} \to \mathbb{C}$는 정칙함수이고 어디에서도 $0$이 아니다.

$\mathbb{D}$는 단일연결 영역이므로([[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)) [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 $m(z)^2 = P(z)$인 정칙함수 $m : \mathbb{D} \to \mathbb{C}$가 있다. $m(0)^2 = 1$이므로 필요하면 $-m$으로 바꾸어 $m(0) = 1$이라 하자. $z$에서의 값이 $m(-z)$인 함수도 제곱이 $P(-z) = P(z)$이고 $0$에서의 값이 $1$이므로, 그 항목의 (4)의 (ii)에 의해 $m$과 같다. 곧 $m(-z) = m(z)$이다.

$q(z) = z\,m(z)$로 두면 $q$는 정칙함수이고 $q(z)^2 = z^2p(z^2) = f(z^2)$, $q(0) = 0$, $q'(0) = m(0) = 1$, $q(-z) = -q(z)$이다. $q$가 단사임을 보이자. $q(z) = q(w)$이면 $f(z^2) = f(w^2)$이고 $z^2$, $w^2 \in \mathbb{D}$이므로 $z^2 = w^2$, 곧 $w = z$이거나 $w = -z$이다. $w = -z$이면 $q(z) = q(-z) = -q(z)$이므로 $q(z) = 0$이고, $f(z^2) = 0 = f(0)$에서 $z = 0$이므로 역시 $w = z$이다.

계수를 셈하자. $m(-z) = m(z)$에서 계수의 유일성에 의해 $m$의 홀수 번째 계수는 $0$이다. $m(z) = 1 + m_2z^2 + \cdots$로 쓰면 $m''(0) = 2m_2$, $m'(0) = 0$이고, $m^2 = P$의 양쪽을 두 번 미분해 $0$을 넣으면 $2m'(0)^2 + 2m(0)m''(0) = 4m_2 = P''(0)$이다. $P(z) = p(z^2) = 1 + a_2z^2 + a_3z^4 + \cdots$이므로 $P''(0) = 2a_2$이고 $m_2 = a_2/2$이다. 따라서 $q(z) = z + (a_2/2)z^3 + \cdots$이다.

유일성을 보이자. $\tilde{q}$도 조건을 만족하면 $\tilde{q}(z) = z\,\tilde{m}(z)$인 정칙함수 $\tilde{m}$이 있고 $\tilde{m}(0) = 1$이다. $z \ne 0$에서 $\tilde{m}(z)^2 = P(z)$이고, 양쪽이 연속이므로 $0$에서도 같다. 정칙 로그와 정칙 n제곱근의 (4)의 (ii)에 의해 $\tilde{m} = m$이다.

**(4).** (3)의 $q$와 $m$을 쓴다. $m$은 어디에서도 $0$이 아니므로 $1/m : \mathbb{D} \to \mathbb{C}$는 정칙함수이다. $u = 1/m$으로 두면 $u(0) = 1$이다. $um = 1$을 한 번, 두 번 미분해 $0$을 넣으면 $u'(0) = -m'(0) = 0$이고
$$
\begin{aligned}
u''(0) &= -2u'(0)m'(0) - m''(0) \\
&= -a_2
\end{aligned}
$$
이다. 따라서 $u(z) = 1 - (a_2/2)z^2 + \cdots$이고, 리만 제거가능 특이점 정리의 (2)에 의해 $u(z) = 1 + z\,h(z)$인 정칙함수 $h : \mathbb{D} \to \mathbb{C}$가 있으며 $h$의 $0$번째 계수는 $0$, 첫째 계수는 $-a_2/2$이다. $z \in \mathbb{D} - \{0\}$에서
$$
\frac{1}{q(z)} = \frac{u(z)}{z} = \frac1z + h(z)
$$
이고, $q$가 단사이며 $z \ne 0$에서 $q(z) \ne 0$이므로 이 함수는 단사이다. [[area-theorem|면적 정리]]의 (2)에 의해 $|-a_2/2| \le 1$, 곧 $|a_2| \le 2$이다.

**(5).** $f = \mathsf{k}_\lambda$이면 (2)의 (i)에 의해 $a_2 = 2\lambda$이므로 $|a_2| = 2$이고 $\lambda = a_2/2$이다. 거꾸로 $|a_2| = 2$라 하고 $\lambda = a_2/2$로 두자. $|\lambda| = 1$이다. (4)의 $h$의 첫째 계수 $-\lambda$의 절댓값이 $1$이고 $0$번째 계수가 $0$이므로, 면적 정리의 (3)에 의해 $\mathbb{D} - \{0\}$에서
$$
\frac{1}{q(z)} = \frac1z - \lambda z = \frac{1 - \lambda z^2}{z}
$$
이다. 따라서 $f(z^2) = q(z)^2 = \dfrac{z^2}{(1 - \lambda z^2)^2} = \mathsf{k}_\lambda(z^2)$이고, 이 식은 $z = 0$에서도 성립한다. $\mathbb{D}$의 모든 $w$에는 $z^2 = w$인 $z$가 있고([[nth-roots-of-complex-numbers|복소수의 n제곱근]]) $|z|^2 = |w| < 1$이므로 $z \in \mathbb{D}$이다. 그러므로 $\mathbb{D}$ 전체에서 $f = \mathsf{k}_\lambda$이다.
:::

## 예시와 반례

:::example[항등함수]
$f(z) = z$는 정규화한 단엽함수이고 $a_2 = 0$입니다. (3)의 $q$도 항등함수입니다. $a_2 = 0$이라고 해서 항등함수인 것은 아닙니다. $z + z^3/3$은 $\mathbb{D}$에서 단사이고 둘째 계수가 $0$입니다. $z \ne w$이면 $1 + (z^2 + zw + w^2)/3 \ne 0$이기 때문입니다.
:::

:::example[쾨베 함수의 제곱근 변환]
$f = \mathsf{k}$이면 $f(z^2) = z^2/(1 - z^2)^2$이므로 $q(z) = z/(1 - z^2)$이고, 셋째 계수는 $1 = a_2/2$입니다. $1/q(z) = 1/z - z$는 면적 정리의 (3)의 등호의 경우입니다.
:::

:::example[원판의 크기를 바꾼 함수]
$F(z) = z^2$은 $B(1, 1)$에서 단사입니다. $z^2 = w^2$이면 $w = \pm z$인데 $B(1, 1)$의 점은 실수부가 양수이기 때문입니다. (1)을 $p = 1$, $R = 1$로 쓰면 정규화한 함수는 $\bigl((1 + z)^2 - 1\bigr)/2 = z + z^2/2$이고 둘째 계수는 $1/2$입니다.
:::

:::counterexample[둘째 계수가 큰 다항함수]
$f(z) = z + 3z^2$은 $f(0) = 0$, $f'(0) = 1$이지만 $a_2 = 3$이므로 (4)에 의해 $\mathbb{D}$에서 단사일 수 없습니다. 실제로 $f(z) = f(w)$는 $z = w$이거나 $z + w = -1/3$이라는 말이고, $f(0) = f(-1/3) = 0$입니다.
:::

:::counterexample[둘째 계수가 작지만 단사가 아닌 함수]
$f(z) = z + z^2$은 $|a_2| = 1 \le 2$이지만 $f'(-1/2) = 0$이므로 $\mathbb{D}$에서 단사가 아닙니다. (4)는 단사이기 위한 필요조건일 뿐입니다.
:::

:::remark[다른 계수]
Qu의 강의록은 정규화한 단엽함수의 모든 계수에 대한 $|a_n| \le n$을 비버바흐 추측 또는 드브랑주의 정리로 진술하고, 1916년에 Bieberbach가 내놓은 추측을 1985년에 de Branges가 증명했다고 적습니다(출처 항목 `qu-univalent-functions`). 이 항목은 $n = 2$만 증명하고, 일반적인 $n$에 대한 정리는 쓰지 않습니다.
:::

## 확인 질문

:::check[$F$가 $B(p, R)$에서 단엽함수일 때 $|F''(p)|$를 $F'(p)$와 $R$로 어림하면 어떻게 됩니까?]
(1)로 정규화한 함수의 둘째 계수가 $RF''(p)/(2F'(p))$이므로 (4)에 의해 $|F''(p)| \le 4|F'(p)|/R$입니다.
:::

:::check[$1/f$에 면적 정리를 바로 쓰면 무엇을 얻습니까?]
$1/f(z) = 1/z - a_2 + (a_2^2 - a_3)z + \cdots$이므로 $|a_2^2 - a_3| \le 1$을 얻습니다. $a_2$는 상수항이 되어 제한을 받지 않습니다.
:::

:::check[제곱근 변환에서 $f$가 단사라는 것은 어디에 쓰였습니까?]
두 곳입니다. $z \ne 0$에서 $f(z) \ne 0$이어서 제곱근을 잡을 수 있다는 데, 그리고 $f(z^2) = f(w^2)$에서 $z^2 = w^2$을 얻는 데 쓰였습니다.
:::
