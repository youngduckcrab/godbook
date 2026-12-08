---
title: 루셰 정리
title_en: Rouché's Theorem
aliases: [루셰의 정리, 대칭판 루셰 정리, Rouché's theorem, symmetric Rouché theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "열린집합 G 위의 두 정칙함수 f, g 와 G 에 드는 닫힌 공 C(a, r) 에서, 원 |z − a| = r 위의 모든 점에서 |f − g| < |f| + |g| 이면 f 와 g 는 원 위에서 0 이 아니고 열린 공 B(a, r) 에서 중복도로 센 영점의 개수가 같다(대칭판). 특히 원 위에서 |g| < |f| 이면 f 와 f + g 의 개수가 같다(고전판). 증명은 f/g 가 원 근처에서 0 이하인 실수를 피하므로 주 로그와 합성한 Log∘(f/g) 가 로그 도함수의 차의 원시함수가 된다는 것과 편각 원리이다."
requires: [argument-principle-on-circles, number-of-zeros-in-a-disk, principal-logarithm, primitive-and-path-integral, path-integral, path-in-the-complex-plane, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, continuity-in-metric-spaces, complex-triangle-inequality, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, adding-or-removing-an-element, complex-number, complex-field, complex-polynomial-function, power-of-a-complex-number, zeros-of-holomorphic-functions, finitely-many-zeros-in-a-closed-disk, definition-of-pi]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.2 소절 Rouché's theorem, Theorem 5.4.2 와 그 증명, Corollary 5.4.3, Example 5.4.4 (pp.139–141)"
    checked: original
    note: "출처 Theorem 5.4.2(p.139)는 0 과 호몰로그이고 감는 수가 0 또는 1 인 사이클 Γ 와 Γ 위에 영점도 극도 없는 두 유리형 함수 f, g 에 대해 Γ 위에서 |f − g| < |f| + |g| 이면 N_f − P_f = N_g − P_g 라고 진술하고, 각주에서 이 강한 꼴은 Estermann(1962)이 증명했다고 적는다. Corollary 5.4.3 은 정칙함수의 꼴이고, 그 뒤 문단은 정칙함수에서는 이 부등식이 Γ 위의 영점을 막는다고 적고(이 항목의 (1)의 첫 문장), 고전적인 꼴은 부등식 |f − g| < |f| 를 쓴다고 한다. 이 항목은 Γ 를 원 경로 γ_{a,r} 로, 함수를 정칙함수로 좁힌다. 출처의 증명(p.140)은 φ = f/g 가 Γ 위에서 (−∞, 0] 을 피하고 '따라서 Γ 의 근방에서' 피한다고 하고, 그 근방에서 Log∘φ 가 φ′/φ 의 원시함수라는 것과 Corollary 3.2.6 과 편각 원리로 끝낸다. 이 항목의 증명도 같은 길이며, 그 근방을 열린집합 U = {z ∈ G : g(z) ≠ 0, f(z)/g(z) ∈ Ω} 로 정하고 열린집합임을 연속성으로 보인다. 출처는 개와 나무의 그림(Figure 5.3)으로 고전적인 꼴을 설명한다. 반례 '등호가 되는 짝'은 p.139 의 '부등식이 엄격하다는 것이 요점이고, 엄격하지 않은 부등식은 삼각부등식으로 늘 참이다'와 같은 발상이고, 그 대상 z² − 1 은 Example 5.4.4(p.141)의 zⁿ + 1 처럼 영점이 모두 단위원 위에 있는 다항함수이고, 출처는 그 예에서 반지름 1 − ε 와 1 + ε 의 원만 쓴다. 확인 질문 '원 위에서 $|g| < |f|$이면 $N(f - g; a, r) = N(f; a, r)$인가?'는 p.139 의 고전적인 꼴 |f − g| < |f| 와 같은 꼴이고, 확인 질문 '$g(z) \\ne 0$인 점 $z$에서 $|f(z) - g(z)| < |f(z)| + |g(z)|$가 깨지는 것은 $f(z)/g(z)$가 어떤 값일 때인가?'는 p.140 의 증명이 부등식을 |φ − 1| < |φ| + 1 로 쓰고 φ 가 (−∞, 0] 을 피한다고 적는 것과 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Theorem rouche 와 그 증명, source/sec_argprinc.ptx:187–206, 249–284"
    checked: original
    note: "출처 Theorem rouche(191–206줄)는 영역 G 의 정칙함수 f, g 와 G 에서 0 과 호모토픽한 양의 방향의 단순 닫힌 조각마다 매끄러운 경로 γ 에 대해 γ 위에서 |f| > |g| 이면 Z(f + g, γ) = Z(f, γ) 라고 진술한다. 이 항목의 (2)가 원 경로에서 그 꼴이다. 출처의 증명(249–284줄)은 f + g = f(1 + g/f) 로 쓰고 1 + g/f 가 γ 위에서 0 이하인 실수를 피하므로 Log(1 + g/f) 가 'γ 위에서' 잘 정의된 정칙함수라고 적는다. 이 항목은 (2)를 (1)에서 얻는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
중복도로 센 영점의 개수 $N(f; a, r)$는 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f, g : G \to \mathbb{C}$는 정칙함수이며, $a$는 복소수, $r$은 양의 실수이고 $C(a, r) \subseteq G$이다.

1. (**대칭판**) $|z - a| = r$인 모든 복소수 $z$에서
   $$
   |f(z) - g(z)| < |f(z)| + |g(z)|
   $$
   라 하자. 그러면 $|z - a| = r$인 모든 $z$에서 $f(z) \ne 0$이고 $g(z) \ne 0$이며, $N(f; a, r)$와 $N(g; a, r)$가 정해지고
   $$
   N(f; a, r) = N(g; a, r)
   $$
   이다.
2. (**고전판**) $|z - a| = r$인 모든 복소수 $z$에서 $|g(z)| < |f(z)|$라 하자. 그러면 $|z - a| = r$인 모든 $z$에서 $f(z) \ne 0$이고 $f(z) + g(z) \ne 0$이며, $z$에서의 값이 $f(z) + g(z)$인 정칙함수를 $f + g$로 쓰면
   $$
   N(f + g; a, r) = N(f; a, r)
   $$
   이다.
:::

:::english
The number of zeros counted with multiplicity $N(f; a, r)$ is that of the entry on the number of zeros in a disk. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and the modulus that of the entry on the modulus of a complex number. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $f, g : G \to \mathbb{C}$ are holomorphic functions, $a$ is a complex number, $r$ is a positive real number, and $C(a, r) \subseteq G$.

1. (**Symmetric form**) Suppose that for every complex number $z$ with $|z - a| = r$,
   $$
   |f(z) - g(z)| < |f(z)| + |g(z)|.
   $$
   Then $f(z) \ne 0$ and $g(z) \ne 0$ for every $z$ with $|z - a| = r$, $N(f; a, r)$ and $N(g; a, r)$ are defined, and
   $$
   N(f; a, r) = N(g; a, r).
   $$
2. (**Classical form**) Suppose $|g(z)| < |f(z)|$ for every complex number $z$ with $|z - a| = r$. Then $f(z) \ne 0$ and $f(z) + g(z) \ne 0$ for every $z$ with $|z - a| = r$, and writing $f + g$ for the holomorphic function whose value at $z$ is $f(z) + g(z)$,
   $$
   N(f + g; a, r) = N(f; a, r).
   $$
:::

## 직관

고전판은 흔히 개와 나무로 설명합니다. 원 위를 한 바퀴 도는 동안 주인은 $f(z)$에, 개는 $f(z) + g(z)$에 있고 나무는 원점에 있습니다. 목줄의 길이 $|g(z)|$가 주인과 나무 사이의 거리 $|f(z)|$보다 늘 짧으면, 개는 나무에 부딪히지 않고 주인과 같은 횟수만큼 나무를 돕니다. 편각 원리라는 이름이 말하듯 그 도는 횟수가 원 안의 영점의 개수이므로 두 개수가 같다는 것입니다. 이 그림은 설명이고, 아래 증명은 도는 횟수를 쓰지 않고 주 로그와 적분으로 합니다.

대칭판의 조건은 더 약하고 뜻이 깔끔합니다. $g(z) \ne 0$일 때 $|f - g| < |f| + |g|$를 $|g|$로 나누면 $|w - 1| < |w| + 1$($w = f(z)/g(z)$)이고, 이 부등식이 깨지는 것은 정확히 $w$가 $0$ 이하인 실수일 때입니다. 곧 대칭판의 조건은 "원 위에서 $f$와 $g$가 $0$이 아니고, $f$와 $g$가 서로 반대 방향을 가리키는 일이 없다"는 것입니다. 그러면 $f/g$의 값은 원 근처에서 주 로그를 쓸 수 있는 곳 $\Omega$에 머물고, $\operatorname{Log}(f/g)$가 $f'/f - g'/g$의 원시함수가 되어 그 적분이 $0$입니다.

부등식이 등호를 허락하면 결론이 깨질 수 있습니다. 반례 '등호가 되는 짝'이 그런 경우이고, 그때는 원 위에 영점이 생깁니다.

## 증명

:::idea
원 위에서 $\varphi = f/g$의 값은 $0$ 이하인 실수가 아니고, 그런 점들의 집합 $U$는 원을 품는 열린집합입니다. $U$ 위에서 $\operatorname{Log} \circ \varphi$의 도함수는 $\varphi'/\varphi = f'/f - g'/g$이므로 원 위의 적분이 $0$이고, 편각 원리로 두 적분을 개수로 읽습니다.
:::

:::hint
$f(z) = t\,g(z)$이고 $t \le 0$이면 $|f(z) - g(z)| = (1 - t)|g(z)|$이고 이것은 $|g(z)| + |f(z)|$입니다.
:::

:::hint
고전판은 대칭판을 $f$와 $f + g$에 씁니다.
:::

:::proof
$K = \{z \in \mathbb{C} : |z - a| = r\}$로 둡니다. [[path-in-the-complex-plane|경로]]의 (3)에 의해 $K$는 닫힌 C¹ 경로 $\gamma_{a,r}$의 상이고, $K \subseteq C(a, r) \subseteq G$입니다. 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이고, $\pi$는 [[definition-of-pi|원주율]]의 것입니다.

**(1)의 증명.** *원 위의 값.* $z \in K$에서 $f(z) = 0$이면 가정은 $|-g(z)| < |g(z)|$, 곧 $|g(z)| < |g(z)|$가 되어 거짓입니다([[modulus-of-complex-number]]의 (2)). 같은 까닭으로 $g(z) \ne 0$입니다. 따라서 [[argument-principle-on-circles|원 위의 편각 원리]]의 (1)에 의해 $N(f; a, r)$와 $N(g; a, r)$가 정해지고, 그 (2)에 의해
$$
\begin{aligned}
\frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{f'}{f} &= N(f; a, r), \\
\frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{g'}{g} &= N(g; a, r)
\end{aligned}
$$
입니다. 여기서 $f'/f : G_f \to \mathbb{C}$, $g'/g : G_g \to \mathbb{C}$는 편각 원리의 (1)의 (ii)의 함수이고 $G_f = \{z \in G : f(z) \ne 0\}$, $G_g = \{z \in G : g(z) \ne 0\}$입니다.

*$\varphi$와 $U$.* [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 $G_g$는 열린집합이고 $\varphi = f|_{G_g} / g|_{G_g} : G_g \to \mathbb{C}$는 정칙함수이며, $G_g$의 모든 점 $z$에서
$$
\varphi'(z) = \frac{f'(z) g(z) - f(z) g'(z)}{g(z)^2}
$$
입니다. [[principal-logarithm|주 로그]]의 $\Omega = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le 0\}$를 써서
$$
U = \{z \in G_g : \varphi(z) \in \Omega\}
$$
로 둡니다(이 증명 안의 이름).

- $U$는 열린집합입니다. $z_0 \in U$라 합시다. 주 로그의 (1)의 (ii)에 의해 $\Omega$는 열린집합이므로 $B(\varphi(z_0), \varepsilon) \subseteq \Omega$인 실수 $\varepsilon > 0$이 있습니다. $\varphi$는 정칙함수이므로 연속이고([[complex-derivative|복소 미분]]의 (3)), [[continuity-in-metric-spaces|거리공간에서의 연속]]의 (1)의 (c)에 의해 실수 $\delta_1 > 0$이 있어 $z \in G_g$이고 $|z - z_0| < \delta_1$이면 $|\varphi(z) - \varphi(z_0)| < \varepsilon$입니다. $G_g$가 열린집합이므로 $B(z_0, \delta_2) \subseteq G_g$인 실수 $\delta_2 > 0$이 있습니다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 $B(z_0, \delta)$의 모든 $z$는 $G_g$에 들고 $\varphi(z) \in B(\varphi(z_0), \varepsilon) \subseteq \Omega$이므로 $B(z_0, \delta) \subseteq U$입니다.
- $K \subseteq U$입니다. $z \in K$이면 위에서 본 대로 $g(z) \ne 0$이므로 $z \in G_g$입니다. $\varphi(z) \notin \Omega$라 하면 $\varphi(z) = \iota(t)$인 실수 $t \le 0$이 있고, $f(z) = \iota(t)\, g(z)$입니다. 그러면 $|f(z)| = |t|\,|g(z)| = -t\,|g(z)|$이고([[modulus-of-complex-number]]의 (5)),
  $$
  \begin{aligned}
  |f(z) - g(z)| &= |\iota(t - 1)\, g(z)| \\
  &= (1 - t)\,|g(z)| \\
  &= |g(z)| + |f(z)|
  \end{aligned}
  $$
  이어서 가정의 부등식에 어긋납니다. 따라서 $\varphi(z) \in \Omega$입니다.
- $U \subseteq G_f \cap G_g$입니다. $z \in U$이면 $z \in G_g$이고, 주 로그의 (1)의 (i)에 의해 $0 \notin \Omega$이므로 $\varphi(z) = f(z)/g(z) \ne 0$이어서 $f(z) \ne 0$입니다.

*원시함수.* 주 로그의 (2)에 의해 $\operatorname{Log} : \Omega \to \mathbb{C}$는 정칙함수이고 $\operatorname{Log}'(w) = 1/w$입니다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $\varphi|_U$는 정칙함수이고 $(\varphi|_U)' = \varphi'|_U$이며, $\varphi|_U$의 값은 모두 $\Omega$에 듭니다. 복소 미분의 법칙의 (5)(연쇄법칙)에 의해 $F = \operatorname{Log} \circ \varphi|_U : U \to \mathbb{C}$는 정칙함수이고, $U$의 모든 $z$에서 $f(z) \ne 0$, $g(z) \ne 0$이므로 체의 연산으로
$$
\begin{aligned}
F'(z) &= \frac{\varphi'(z)}{\varphi(z)} \\
&= \frac{f'(z) g(z) - f(z) g'(z)}{g(z)^2} \\
&\qquad \cdot \frac{g(z)}{f(z)} \\
&= \frac{f'(z)}{f(z)} - \frac{g'(z)}{g(z)}
\end{aligned}
$$
입니다. 곧 $z \in U$에서의 값이 $f'(z)/f(z) - g'(z)/g(z)$인 함수를 $D : U \to \mathbb{C}$로 두면 $F$는 $U$ 위의 $D$의 복소 원시함수입니다. $D$는 $F'$이고 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 도함수와 코시 부등식]]의 (1)에 의해 정칙함수이므로 연속이고, $\gamma_{a,r}$는 상 $K$가 $U$의 부분집합인 닫힌 C¹ 경로입니다. [[primitive-and-path-integral|원시함수와 경로 적분]]의 (3)에 의해 $\int_{\gamma_{a,r}} D = 0$입니다.

*결론.* $(f'/f)|_U$와 $(g'/g)|_U$는 $K$의 모든 점에서 각각 $f'/f$, $g'/g$와 같은 값을 갖고, $D = (f'/f)|_U - (g'/g)|_U$입니다. [[path-integral|경로 적분]]의 (1)에 의해
$$
0 = \int_{\gamma_{a,r}} D = \int_{\gamma_{a,r}} \frac{f'}{f} - \int_{\gamma_{a,r}} \frac{g'}{g}
$$
이고, 위의 두 등식을 넣으면 $2\pi i\,(N(f; a, r) - N(g; a, r)) = 0$입니다. $2\pi i \ne 0$이므로 $N(f; a, r)$와 $N(g; a, r)$를 복소수 자리에 쓴 두 수가 같고, [[complex-field]]의 $\iota$는 단사이므로 $N(f; a, r) = N(g; a, r)$입니다.

**(2)의 증명.** 복소 미분의 법칙의 (1)에 의해 $f + g$는 정칙함수입니다. $z \in K$라 합시다. $f(z) = 0$이면 가정은 $|g(z)| < 0$이 되어 거짓이므로 $f(z) \ne 0$입니다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|f(z) + g(z)| = |f(z) - (-g(z))| \ge |f(z)| - |g(z)| > 0$이므로 $f(z) + g(z) \ne 0$입니다. 또
$$
\begin{aligned}
&|f(z) - (f(z) + g(z))| \\
&\quad = |g(z)| < |f(z)| \\
&\quad \le |f(z)| + |f(z) + g(z)|
\end{aligned}
$$
이므로 (1)을 $f$와 $f + g$에 쓰면 $N(f; a, r) = N(f + g; a, r)$입니다.
:::

## 예시와 반례

:::example[대칭판으로 바로 비교하는 짝]
$z$에서의 값이 $g(z) = z$, $f(z) = z^2/2 + 2iz = z(z/2 + 2i)$인 두 정함수([[complex-polynomial-function|복소 다항함수]])와 $a = 0$, $r = 1$을 봅시다.

- $|z| = 1$이면 $f(z)/g(z) = z/2 + 2i$이고 그 허수부는 $2 + \operatorname{Im}(z)/2 \ge 3/2 > 0$이므로 $0$ 이하인 실수가 아닙니다. $|f(z) - g(z)| = |z/2 + 2i - 1|$이고 $|f(z)| + |g(z)| = |z/2 + 2i| + 1$인데, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (3)에 의해 등호는 $z/2 + 2i$가 $0$ 이하인 실수일 때만 되므로 대칭판의 부등식 $|f(z) - g(z)| < |f(z)| + |g(z)|$가 성립합니다.
- (1)에 의해 $N(f; 0, 1) = N(g; 0, 1)$입니다. 실제로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 뜻으로 $g$의 영점은 중복도 $1$인 $0$ 하나이고($z = (z - 0) \cdot 1$), $f$의 영점은 $0$(중복도 $1$, 남은 인수의 값 $2i \ne 0$)과 $|-4i| = 4$인 $-4i$이므로 둘 다 $1$입니다.

이 짝에는 고전판을 그대로 쓸 수 없습니다. $|z| = 1$에서 $|f(z) - g(z)| \ge |-1 + 2i| - |z/2|$이고 이 값은 $\sqrt{5} - 1/2 > 1 = |g(z)|$이므로 "$|f - g| < |g|$"가 성립하지 않고, $z = -1$에서는 $f(-1) = 1/2 - 2i$이고 $f(-1) - g(-1) = 3/2 - 2i$이므로 $|f(-1) - g(-1)| = 5/2$이지만 $|f(-1)| = \sqrt{17}/2 < 5/2$이어서 "$|f - g| < |f|$"도 성립하지 않습니다. (고전판을 $f$와 $2iz$의 함수에 쓰면 $|f(z) - 2iz| = 1/2 < 2$이므로 같은 결론을 다른 길로 얻습니다.)
:::

:::counterexample[등호가 되는 짝]
$z$에서의 값이 $f(z) = z^2$, $g(z) = -1$인 두 정함수와 $a = 0$, $r = 1$을 봅시다. $|z| = 1$이면 $|g(z)| = 1 = |f(z)|$이므로 고전판의 엄격한 부등식이 성립하지 않습니다. 실제로 $f + g$의 값 $z^2 - 1$은 원 $|z| = 1$ 위의 점 $1$과 $-1$에서 $0$이므로 $N(f + g; 0, 1)$은 원 위의 편각 원리로 다룰 수 없습니다. $(f + g)(0) = -1 \ne 0$이므로 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (2)의 (ii)에 의해 $N(f + g; 0, 1)$은 정해지고, $B(0, 1)$에 영점이 없으므로 $0$입니다. 한편 $z^2 = (z - 0)^2 \cdot 1$([[power-of-a-complex-number]])이므로 $0$은 $f$의 중복도 $2$인 영점이고 $N(f; 0, 1) = 2$입니다. 부등식의 엄격함을 뺄 수 없습니다.
:::

## 확인 질문

:::check[원 위에서 $|g| < |f|$이면 $N(f - g; a, r) = N(f; a, r)$인가?]
그렇습니다. $-g$도 정칙함수이고 $|-g(z)| = |g(z)| < |f(z)|$이므로 (2)를 $f$와 $-g$에 쓰면 됩니다.
:::

:::check[$g(z) \ne 0$인 점 $z$에서 $|f(z) - g(z)| < |f(z)| + |g(z)|$가 깨지는 것은 $f(z)/g(z)$가 어떤 값일 때인가?]
정확히 $f(z)/g(z)$가 $0$ 이하인 실수일 때입니다. 그런 실수 $t$이면 증명의 계산대로 등호가 됩니다. 거꾸로 등호가 되면 $|f(z) + (-g(z))| = |f(z)| + |-g(z)|$이고 $-g(z) \ne 0$이므로 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (3)에 의해 $f(z) = c\,(-g(z))$인 실수 $c \ge 0$이 있어, $f(z)/g(z) = -c \le 0$입니다.
:::
