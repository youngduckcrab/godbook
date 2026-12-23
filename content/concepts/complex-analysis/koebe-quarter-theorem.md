---
title: 쾨베의 1/4 정리
title_en: Koebe Quarter Theorem
aliases: [쾨베 1/4 정리, 쾨베의 사분의 일 정리, Koebe one-quarter theorem, Koebe 1/4 theorem, one-quarter theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판에서 단사인 정칙함수가 중심을 0 으로 보내고 중심의 미분계수가 1 이면, 그 상은 0 을 중심으로 하는 반지름 1/4 의 원판을 품는다. 1/4 은 더 크게 할 수 없고, 거기에 닿는 것은 쾨베 함수와 그것을 돌린 것뿐이다. 둘째 계수의 어림을 두 번 써서 증명한다."
requires: [bieberbach-second-coefficient, biholomorphic-function, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, complex-derivative, complex-derivative-rules, elementary-biholomorphic-maps, injective-holomorphic-function, schwarz-lemma]
proof: full
sources:
  - ref: fornaess-complex-dynamics
    loc: "Theorem 3.10 (p.31), Theorem 3.12 (p.32) 와 그 증명 (p.33–34)"
    checked: original
    note: "빠진 값 c 로 cf/(c − f) 를 만들어 둘째 계수의 어림을 두 번 쓰는 증명은 출처의 것이다. 출처의 진술은 정규화한 함수에 대한 (1)이다."
  - ref: qu-univalent-functions
    loc: "Theorem 1.3.7 (Koebe One-Quarter Theorem) (p.18), Theorem 3.1.4 의 증명 (p.34–35)"
    checked: original
    note: "진술만 있고 증명은 다른 책에 넘긴다. 변환 (vi) Omitted-value transformation 은 p.10 에 이름만 나온다. p.34 는 상이 반지름 ρ 의 원판을 품으면 0 에서의 미분계수가 ρ 이상이라는 것을 역함수에 슈바르츠 보조정리를 써서 얻는데, (5)와 같은 논법이다. p.35 는 정규화하지 않은 함수에 1/4 정리를 써서 상이 반지름 |f′(0)|/4 의 원판을 품는다고 하며, (2)에서 단위 원판인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단엽함수(단사인 정칙함수), 정규화한 단엽함수, 둘째 계수, 돌린 쾨베 함수 $\mathsf{k}_\lambda$는 [[bieberbach-second-coefficient|단엽함수의 둘째 계수]]의 것이고, 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이고, 열린 공 $B(p, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다.

다음이 성립한다. (1), (4)에서 $f : \mathbb{D} \to \mathbb{C}$는 정규화한 단엽함수이다.

1. (**쾨베의 $1/4$ 정리**, Koebe quarter theorem) $B(0, 1/4) \subseteq f(\mathbb{D})$이다.
2. (아무 원판에서) $p$가 복소수, $R$이 양의 실수이고 $F : B(p, R) \to \mathbb{C}$가 단사인 정칙함수이면
   $$
   \begin{aligned}
   &B\Bigl(F(p),\ \frac{R\,|F'(p)|}{4}\Bigr) \\
   &\quad \subseteq F(B(p, R))
   \end{aligned}
   $$
   이다.
3. ($1/4$은 가장 크다) $\rho > 1/4$이면 $B(0, \rho)$는 쾨베 함수의 상 $\mathsf{k}(\mathbb{D})$에 포함되지 않는다. 따라서 모든 정규화한 단엽함수의 상이 $B(0, \rho)$를 포함하게 하는 가장 큰 양수 $\rho$는 $1/4$이다.
4. (**등호**) $c$가 $|c| = 1/4$이고 $c \notin f(\mathbb{D})$인 복소수이면 $f = \mathsf{k}_\lambda$이고 $\lambda = -\dfrac{1}{4c}$이다. 거꾸로 $|\lambda| = 1$이면 $c = -\dfrac{1}{4\lambda}$은 $\mathsf{k}_\lambda(\mathbb{D})$에 속하지 않고, 절댓값이 $1/4$인 다른 복소수는 모두 $\mathsf{k}_\lambda(\mathbb{D})$에 속한다.
5. (위쪽의 한도) (2)의 $F$와 양수 $\rho$에 대하여 $B(F(p), \rho) \subseteq F(B(p, R))$이면 $\rho \le R\,|F'(p)|$이다.
:::

:::english
In (1) and (4), $f : \mathbb{D} \to \mathbb{C}$ is a normalized univalent function: holomorphic, injective, $f(0) = 0$, $f'(0) = 1$.

1. (**Koebe quarter theorem**) $B(0, 1/4) \subseteq f(\mathbb{D})$.
2. If $F : B(p, R) \to \mathbb{C}$ is holomorphic and injective, then $B\bigl(F(p), R|F'(p)|/4\bigr) \subseteq F(B(p, R))$.
3. If $\rho > 1/4$, then $B(0, \rho) \not\subseteq \mathsf{k}(\mathbb{D})$ for the Koebe function $\mathsf{k}$. So $1/4$ is the largest $\rho > 0$ such that $B(0, \rho)$ lies in the image of every normalized univalent function.
4. (**Equality**) If $|c| = 1/4$ and $c \notin f(\mathbb{D})$, then $f = \mathsf{k}_\lambda$ with $\lambda = -1/(4c)$. Conversely, for $|\lambda| = 1$ the number $c = -1/(4\lambda)$ is not in $\mathsf{k}_\lambda(\mathbb{D})$, and every other complex number of modulus $1/4$ is.
5. If $F$ is as in (2) and $B(F(p), \rho) \subseteq F(B(p, R))$ for some $\rho > 0$, then $\rho \le R|F'(p)|$.
:::

## 직관

정칙함수가 중심을 $0$으로 보내고 중심에서 배율이 $1$이면, 상은 $0$ 둘레의 작은 원판을 품습니다. 그 원판이 얼마나 큰지는 함수마다 다를 것 같습니다. 단사라는 조건이 없으면 정말 그렇습니다. 아래의 반례처럼 $0$에 아무리 가까운 값도 빠뜨릴 수 있습니다. 그런데 단사이기만 하면 반지름 $1/4$의 원판은 늘 통째로 들어갑니다. 어떤 함수인지 묻지 않아도 됩니다.

까닭은 이렇습니다. 상이 $c$를 빠뜨리면 $f$에 뫼비우스 변환을 하나 더 써서 새 정규화한 단엽함수를 만들 수 있고, 그 둘째 계수는 $a_2 + 1/c$입니다. $c$가 $0$에 가까우면 $1/c$이 커서 $a_2$와 $a_2 + 1/c$이 서로 멀리 떨어집니다. 그런데 둘 다 절댓값이 $2$ 이하여야 하므로 둘 사이의 거리는 $4$ 이하입니다.

(2)는 자리와 크기를 되돌린 꼴입니다. 단사인 정칙함수의 상에서 $F(p)$로부터 상의 바깥까지의 거리는 $R|F'(p)|/4$보다 작을 수 없습니다. (5)는 반대쪽 한도로, 슈바르츠 보조정리에서 나옵니다. 둘을 합치면 $F(p)$를 중심으로 상에 들어가는 원판이 얼마나 클 수 있는지를 미분계수 하나로 네 배의 오차 안에서 알 수 있습니다.

## 증명

:::idea
$c \notin f(\mathbb{D})$이면 $cf/(c - f)$도 정규화한 단엽함수이고 그 둘째 계수는 $a_2 + 1/c$이다. $|a_2| \le 2$와 $|a_2 + 1/c| \le 2$에서 $|1/c| \le 4$이다.
:::

:::hint
$\dfrac{cf}{c - f} = -c + \dfrac{c^2}{c - f}$로 쓰면 미분과 단사를 모두 쉽게 볼 수 있다.
:::

:::proof
**(가) 빠진 값으로 만든 함수.** $f$가 정규화한 단엽함수이고 둘째 계수가 $a_2$이며 $c \notin f(\mathbb{D})$라 하자. $f(0) = 0$이므로 $c \ne 0$이다. $\mathbb{D}$의 모든 $z$에서 $c - f(z) \ne 0$이므로, $z$에서의 값이
$$
\begin{aligned}
g(z) &= \frac{c\,f(z)}{c - f(z)} \\
&= -c + \frac{c^2}{c - f(z)}
\end{aligned}
$$
인 함수 $g : \mathbb{D} \to \mathbb{C}$는 정칙함수이다. $g(z) = g(w)$이면 둘째 꼴에서 $f(z) = f(w)$이므로 $z = w$이다. 곧 $g$는 단사이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (3)에 의해
$$
\begin{aligned}
g' &= \frac{c^2f'}{(c - f)^2}, \\
g'' &= \frac{c^2f''}{(c - f)^2} + \frac{2c^2(f')^2}{(c - f)^3}
\end{aligned}
$$
이고, $f(0) = 0$, $f'(0) = 1$, $f''(0) = 2a_2$이므로 $g(0) = 0$, $g'(0) = 1$, $g''(0) = 2a_2 + 2/c$이다. 따라서 $g$는 정규화한 단엽함수이고 그 둘째 계수는 $a_2 + 1/c$이다.

**(1).** $c \notin f(\mathbb{D})$라 하자. (가)의 두 함수 $f$, $g$에 단엽함수의 둘째 계수의 (4)를 쓰면
$$
\begin{aligned}
\Bigl|\frac1c\Bigr| &\le \Bigl|a_2 + \frac1c\Bigr| + |a_2| \\
&\le 4
\end{aligned}
$$
이므로 $|c| \ge 1/4$이다. 곧 $|c| < 1/4$이면 $c \in f(\mathbb{D})$이다.

**(2).** 단엽함수의 둘째 계수의 (1)로 $F$를 정규화한 함수를 $f$라 하면 $F(p + Rz) = F(p) + RF'(p)f(z)$이다. $|w - F(p)| < R|F'(p)|/4$이면 $(w - F(p))/(RF'(p)) \in B(0, 1/4)$이므로 (1)에 의해 이것이 $f(z)$와 같은 $z \in \mathbb{D}$가 있고, $w = F(p + Rz)$이다.

**(3).** [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (iii)에 의해 $\mathsf{k}(\mathbb{D}) = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le -1/4\}$이다. $-1/4$은 $\mathsf{k}(\mathbb{D})$에 속하지 않고, $\rho > 1/4$이면 $B(0, \rho)$에 속한다. $\mathsf{k}$는 정규화한 단엽함수이므로 (1)과 합치면 나머지 문장을 얻는다.

**(4).** $|c| = 1/4$이고 $c \notin f(\mathbb{D})$이면 (1)의 증명의 부등식에서 $4 = |1/c| \le |a_2 + 1/c| + |a_2| \le 2 + |a_2| \le 4$이므로 $|a_2| = 2$이다. 단엽함수의 둘째 계수의 (5)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $f = \mathsf{k}_\lambda$이다. $\mathsf{k}_\lambda(z) = \lambda^{-1}\mathsf{k}(\lambda z)$이고 $z$가 $\mathbb{D}$를 움직이면 $\lambda z$도 $\mathbb{D}$ 전체를 움직이므로
$$
\begin{aligned}
&\mathsf{k}_\lambda(\mathbb{D}) = \mathbb{C} \\
&\quad - \{\lambda^{-1}\iota(t) : t \in \mathbb{R},\ t \le -1/4\}
\end{aligned}
$$
이다. 빠진 값 가운데 절댓값이 $1/4$인 것은 $t = -1/4$일 때의 $-\dfrac{1}{4\lambda}$ 하나뿐이다. 이것이 거꾸로의 문장이고, 또 $c = -\dfrac{1}{4\lambda}$, 곧 $\lambda = -\dfrac{1}{4c}$을 준다.

**(5).** $B(F(p), \rho) \subseteq F(B(p, R))$라 하자. [[injective-holomorphic-function|단사인 정칙함수]]의 (2)의 (ii)에 의해 $F$의 역함수 $F^{-1}$은 정칙함수이고, $z \in \mathbb{D}$에서의 값이
$$
\psi(z) = \frac{F^{-1}(F(p) + \rho z) - p}{R}
$$
인 정칙함수 $\psi : \mathbb{D} \to \mathbb{C}$가 정해진다. $\psi$의 값은 $\mathbb{D}$에 들고 $\psi(0) = 0$이며, 같은 항목에 의해 $\psi'(0) = \dfrac{\rho}{R\,F'(p)}$이다. [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $|\psi'(0)| \le 1$이다.
:::

## 예시와 반례

:::example[항등함수]
$f(z) = z$의 상은 $\mathbb{D}$이므로 반지름이 $1/4$보다 훨씬 큰 원판 $B(0, 1)$을 품습니다. (5)에 의해 정규화한 단엽함수의 상이 $B(0, \rho)$를 품으면 $\rho \le 1$이므로, 이 함수가 품는 원판은 가능한 것 가운데 가장 큽니다.
:::

:::example[반평면으로 가는 함수]
$f(z) = z/(1 - z)$는 정규화한 단엽함수이고 상은 $\{w : \operatorname{Re} w > -1/2\}$입니다. $w = z/(1 - z)$이면 $1 + 2w = (1 + z)/(1 - z)$이고 이것이 실수부가 양수인 복소수 전체를 움직이기 때문입니다. 상은 $B(0, 1/2)$를 품고, $-1/2$을 빠뜨리므로 $\rho > 1/2$인 $B(0, \rho)$는 품지 않습니다.
:::

:::example[빠진 값을 알 때]
정규화한 단엽함수 $f$가 $c = 1/3$을 빠뜨리면 (가)에 의해 $|a_2 + 3| \le 2$입니다. 그래서 $a_2$의 실수부는 $-1$ 이하입니다. 값 하나를 빠뜨린다는 것이 둘째 계수의 자리까지 좁혀 줍니다.
:::

:::counterexample[단사가 아닌 $(e^{nz} - 1)/n$]
자연수 $n$에 대하여 $f_n(z) = (\exp(nz) - 1)/n$은 $f_n(0) = 0$, $f_n'(0) = 1$인 정칙함수이지만 $\exp$가 $0$을 값으로 갖지 않으므로 $-1/n$을 빠뜨립니다. $n \ge 5$이면 $B(0, 1/4)$는 상에 포함되지 않습니다. $f_n$은 단사가 아닙니다. $n \ge 4$이면 $\pi < n$이라 $\pi i/n$과 $-\pi i/n$이 $\mathbb{D}$의 서로 다른 점이고, 두 점에서 $\exp(nz)$의 값이 모두 $-1$이기 때문입니다.
:::

:::counterexample[$F(p)$가 중심이 아닌 원판]
(2)의 원판은 $F(p)$를 중심으로 합니다. $F(z) = 2z$, $p = 0$, $R = 1$이면 상은 $B(0, 2)$입니다. 반지름이 $R|F'(p)|/4 = 1/2$이어도 중심을 $7/4$로 옮긴 $B(7/4, 1/2)$는 $2$를 품으므로 상에 포함되지 않습니다.
:::

## 확인 질문

:::check[$F$가 $B(0, 2)$에서 단사인 정칙함수이고 $F(0) = 1$, $F'(0) = 6i$이면 $F$의 값에 $0$이 반드시 있습니까?]
있습니다. (2)에 의해 상은 $B(1, 2 \cdot 6/4) = B(1, 3)$을 품고 $|0 - 1| = 1 < 3$입니다.
:::

:::check[정규화한 단엽함수가 $c$를 빠뜨리고 $|c| = 1/4$이면 그 함수의 상은 유계일 수 있습니까?]
없습니다. (4)에 의해 돌린 쾨베 함수이고, 그 상은 평면에서 반직선 하나를 뺀 집합입니다.
:::

:::check[단사인 정칙함수 $F : B(p, R) \to \mathbb{C}$의 상이 $B(F(p), 1)$ 안에 들면 $|F'(p)|$는 얼마 이하입니까?]
$4/R$ 이하입니다. $4/R$보다 크면 (2)에 의해 상이 반지름이 $1$보다 큰 $B(F(p), R|F'(p)|/4)$를 품게 됩니다. 사실 슈바르츠 보조정리의 (4)를 쓰면 단사가 아니어도 $1/R$ 이하라는 더 좋은 어림을 얻습니다.
:::
