---
title: 리우빌 확대와 리우빌 해
title_en: Liouvillian Extensions and Liouvillian Solutions
aliases: [리우빌 확대, 리우빌 해, 일반화된 구적에 의한 확대, Liouvillian extension, Liouvillian solution, generalized quadratures]
kind: definition
field: field-theory
msc: ["12H05", "34M15"]
level: undergrad
summary: 미분체에 대수적 원소, 원시함수, 원시함수의 지수를 하나씩 유한 번 붙여 얻는 미분 확대체를 리우빌 확대라 한다. 초등 확대는 리우빌 확대이고, 일계 선형 방정식의 해는 언제나 리우빌 확대 안에 놓인다.
requires: [derivation-of-a-ring, derivations-on-a-rational-function-field, derivation-on-a-finite-extension, differential-constants, elementary-function-on-a-region, field-of-meromorphic-functions, cauchy-theorem-for-star-shaped-sets, holomorphic-logarithm-and-roots, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, eisenstein-criterion, extension-field, characteristic-of-a-ring]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.5절, Definition 1.5.6, p.44"
    checked: original
    note: "탑의 세 가지 단계가 같다. 출처는 방정식의 피카르–베시오 확대가 탑의 마지막 체에 포함될 때 방정식 전체가 풀린다고 하고, 여기서는 0 이 아닌 해 하나가 리우빌 확대에 있는지를 묻는다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.2.3절 Extensions by generalized quadratures, Definition 2.2, p.4; 2.4.1절, Theorem 2.12 뒤의 문단, p.15"
    checked: original
    note: "출처의 이름은 일반화된 구적에 의한 확대이고, 탑의 마지막 체에 포함되는 체도 그렇게 부른다. 여기서는 탑의 마지막 체 자신을 리우빌 확대라 한다. 일계 선형 방정식이 언제나 구적으로 풀린다는 것은 출처가 Theorem 2.12 의 뒤에서 증명 없이 적은 사실이고, 여기서는 (4)로 증명한다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1"
    checked: original
    note: "출처의 liouvillian 원소와 확대의 정의가 (가), (나), (다)의 탑과 같다."
  - ref: acosta-humanez-blazquez-sanz-rational-potentials
    loc: "1.1절 Picard-Vessiot theory, Definition 3, Definition 4, p.5"
    checked: original
    note: "이계 방정식의 해가 리우빌 해라는 말을 같은 세 가지 단계의 탑으로 정의한다. 출처의 정의는 해 하나에 관한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 부분체, 미분 확대체, $a'$, $a^{(k)}$, 로그 미분은 [[derivation-of-a-ring|환의 미분]]의 것이고, $K(t)$는 [[derivations-on-a-rational-function-field|원소를 붙인 체]], 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], 유한 확대는 [[extension-field|확대체]], 초등 확대는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다. $K$는 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이다.

**리우빌 확대.** $L$이 $K$의 미분 확대체라 하자. $L$이 $K$의 **리우빌 확대**(Liouvillian extension)인 것은 정확히, 정수 $n \ge 0$과 $L$의 부분체의 열
$$
K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_n = L
$$
과 $t_1, \dots, t_n \in L$이 있어, 모든 $i = 1, \dots, n$에서 $K_i = K_{i-1}(t_i)$이고 다음 가운데 하나가 성립할 때이다.

- (가) (대수적) $t_i$가 $K_{i-1}$ 위에서 대수적이다.
- (나) (원시함수) $t_i' \in K_{i-1}$이다.
- (다) (원시함수의 지수) $t_i \ne 0$이고 $\dfrac{t_i'}{t_i} \in K_{i-1}$이다.

이런 열과 $t_1, \dots, t_n$을 $K$에서 $L$로 가는 **리우빌 확대의 탑**이라 한다. $n = 0$이면 $L = K$이다. $L$이 $K$에 없던 [[differential-constants|상수]]를 가져도 된다.

**리우빌 해.** $N$이 자연수이고 $a_0, \dots, a_{N-1} \in K$라 하자. 방정식
$$
\begin{aligned}
&y^{(N)} + a_{N-1}y^{(N-1)} \\
&\quad + \cdots + a_0y = 0
\end{aligned}
$$
이 **$K$ 위에서 $0$ 아닌 리우빌 해를 갖는다**는 것은 정확히, $K$의 어떤 리우빌 확대 $L$에 이 등식을 만족하는 $y \ne 0$이 있을 때이다.

다음이 성립한다.

1. (**탑과 미분 부분체**) $E$가 $K$의 미분 확대체이고, $E$의 부분체의 열 $K = K_0 \subseteq \cdots \subseteq K_n$과 $t_1, \dots, t_n \in E$가 모든 $i$에서 $K_i = K_{i-1}(t_i)$이고 (가), (나), (다) 가운데 하나를 만족한다고 하자. 그러면 모든 $K_i$는 $E$의 미분 부분체이고 $K$의 리우빌 확대이다.
2. (**잇기와 유한 확대**) $L$이 $K$의 리우빌 확대이고 $M$이 $L$의 리우빌 확대이면, $M$은 $K$의 리우빌 확대이다. $K$의 미분 확대체이면서 $K$의 유한 확대인 체는 모두 $K$의 리우빌 확대이다.
3. (**초등 확대**) $K$의 초등 확대는 모두 $K$의 리우빌 확대이다.
4. (**원시함수와 일계 선형 방정식**) $a, b \in K$라 하자.
   - (i) $K$의 리우빌 확대 $K(s)$로서 $s' = a$인 것이 있고, $s \ne 0$이고 $s' = as$인 것도 있다.
   - (ii) $K$의 어떤 리우빌 확대에 $y' = ay + b$인 $y$가 있다.
   - (iii) $E$가 $K$의 미분 확대체이고 $y \in E$가 $y' = ay + b$를 만족하면, $E$의 어떤 미분 확대체 $E_1$ 안에 $y$를 원소로 갖는 $K$의 리우빌 확대가 있다.
:::

:::english
Differential fields, differential subfields, differential extension fields, $a'$, $a^{(k)}$ and logarithmic derivatives are those of derivations of a ring, $K(t)$ is the field obtained by adjoining elements, algebraic elements and finite extensions have their usual meaning, and elementary extensions are those of the item on elementary functions on a region. $K$ is a differential field of characteristic $0$.

**Liouvillian extensions.** Let $L$ be a differential extension field of $K$. $L$ is a **Liouvillian extension** of $K$ exactly when there are an integer $n \ge 0$, a sequence of subfields
$$
K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_n = L
$$
of $L$ and $t_1, \dots, t_n \in L$ such that for every $i = 1, \dots, n$ we have $K_i = K_{i-1}(t_i)$ and one of the following holds.

- (a) (Algebraic) $t_i$ is algebraic over $K_{i-1}$.
- (b) (Antiderivative) $t_i' \in K_{i-1}$.
- (c) (Exponential of an antiderivative) $t_i \ne 0$ and $\dfrac{t_i'}{t_i} \in K_{i-1}$.

Such a sequence together with $t_1, \dots, t_n$ is called a **tower of Liouvillian extensions** from $K$ to $L$. If $n = 0$ then $L = K$. $L$ is allowed to have constants that are not in $K$.

**Liouvillian solutions.** Let $N$ be a natural number and $a_0, \dots, a_{N-1} \in K$. The equation
$$
\begin{aligned}
&y^{(N)} + a_{N-1}y^{(N-1)} \\
&\quad + \cdots + a_0y = 0
\end{aligned}
$$
**has a nonzero Liouvillian solution over $K$** exactly when some Liouvillian extension $L$ of $K$ contains some $y \ne 0$ satisfying this equality.

The following hold.

1. (**Towers and differential subfields**) Let $E$ be a differential extension field of $K$, and suppose that a sequence of subfields $K = K_0 \subseteq \cdots \subseteq K_n$ of $E$ and $t_1, \dots, t_n \in E$ satisfy $K_i = K_{i-1}(t_i)$ and one of (a), (b), (c) for every $i$. Then every $K_i$ is a differential subfield of $E$ and a Liouvillian extension of $K$.
2. (**Composition and finite extensions**) If $L$ is a Liouvillian extension of $K$ and $M$ is a Liouvillian extension of $L$, then $M$ is a Liouvillian extension of $K$. Every differential extension field of $K$ that is a finite extension of $K$ is a Liouvillian extension of $K$.
3. (**Elementary extensions**) Every elementary extension of $K$ is a Liouvillian extension of $K$.
4. (**Antiderivatives and first order linear equations**) Let $a, b \in K$.
   - (i) There is a Liouvillian extension $K(s)$ of $K$ with $s' = a$, and there is one with $s \ne 0$ and $s' = as$.
   - (ii) Some Liouvillian extension of $K$ contains some $y$ with $y' = ay + b$.
   - (iii) If $E$ is a differential extension field of $K$ and $y \in E$ satisfies $y' = ay + b$, then some differential extension field $E_1$ of $E$ contains a Liouvillian extension of $K$ having $y$ as an element.
:::

## 직관

초등함수를 만들 때는 이미 만든 함수에 로그와 지수를 씌우거나 대수방정식을 풉니다. 여기에 "적분 단추"를 하나 더 단 계산기를 떠올리면 리우빌 확대가 됩니다. 이미 만든 함수의 원시함수를, 그것이 초등함수이든 아니든 새 원소로 붙여도 됩니다.

로그 $\log u$는 $\dfrac{u'}{u}$의 원시함수이므로 적분 단추가 로그 단추를 대신합니다. 지수 $\exp(u)$는 로그 미분이 $u'$인 원소이고, (다)는 로그 미분이 아래 체의 아무 원소여도 된다고 하므로 역시 더 넓습니다. 그래서 리우빌 확대는 초등 확대를 모두 포함합니다.

일계 선형 방정식 $y' = ay + b$를 푸는 익숙한 방법은 적분인자를 곱하는 것입니다. 먼저 $s' = as$인 $s$를 만들고, $\dfrac{y}{s}$가 $\dfrac{b}{s}$의 원시함수라는 것을 씁니다. 지수 단추 한 번과 적분 단추 한 번입니다. 이계 방정식에는 이런 방법이 늘 있지는 않고, 그래서 "리우빌 해를 갖는가?"가 물을 만한 물음이 됩니다.

## 증명

:::idea
(1)은 탑을 아래에서 한 칸씩 올라가며 $t_i'$이 $K_{i-1}(t_i)$에 남는다는 것을 본다. (2)와 (3)은 탑을 이어 붙이거나 다시 읽는 일이다. (4)는 유리함수체에 원하는 미분을 주고, 적분인자로 나눈다.
:::

:::hint
$y' = ay + b$이고 $s' = as$, $s \ne 0$이면 $\left(\dfrac{y}{s}\right)'$은 무엇인지 계산해 봅시다.
:::

:::proof
**(1)** $i$에 관한 귀납법으로 $K_i$가 $E$의 미분 부분체임을 보인다. $K_0 = K$는 그렇다. $i \ge 1$이고 $K_{i-1}$이 미분 부분체라 하자. $t_i$가 (가)를 만족하면 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (2)의 (i)에 의해 $K_i = K_{i-1}(t_i)$는 미분 부분체이다. (나)이면 $t_i' \in K_{i-1}$이고, (다)이면 $c = \dfrac{t_i'}{t_i} \in K_{i-1}$에 대하여 $t_i' = ct_i$이다. 두 경우 모두 $t_i' \in K_{i-1}(t_i)$이므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 $K_i$는 미분 부분체이다. 그러므로 $K_i$는 $K$의 미분 확대체이고, 열 $K_0 \subseteq \cdots \subseteq K_i$와 $t_1, \dots, t_i$가 리우빌 확대의 탑이다.

**(2)** $K$에서 $L$로 가는 탑의 뒤에 $L$에서 $M$으로 가는 탑을 이으면 $K$에서 $M$으로 가는 탑이다. $F$가 $K$의 미분 확대체이고 유한 확대이면, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (5)에 의해 $K$ 위에서 대수적인 $\alpha_1, \dots, \alpha_n$으로 $F = K(\alpha_1, \dots, \alpha_n)$이다. $K_i = K(\alpha_1, \dots, \alpha_i)$로 두면 $K_i = K_{i-1}(\alpha_i)$이고 $\alpha_i$는 $K_{i-1}$ 위에서도 대수적이므로 모든 단계가 (가)이다.

**(3)** 초등 확대의 탑에서 대수적인 단계는 (가)이다. 로그의 단계에서는 $0$이 아닌 $u \in K_{i-1}$로 $t_i' = \dfrac{u'}{u}$이고, $K_{i-1}$은 $K$의 미분 확대체 안의 미분 부분체이므로([[elementary-function-on-a-region|영역 위의 초등함수]]의 (5)의 (i)) $u' \in K_{i-1}$, 따라서 $t_i' \in K_{i-1}$이다. 지수의 단계에서는 $t_i \ne 0$이고 $u \in K_{i-1}$로 $\dfrac{t_i'}{t_i} = u' \in K_{i-1}$이다. 그래서 같은 탑이 리우빌 확대의 탑이다.

**(4)** (i) [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (3)의 (i)에 의해 $K$ 위의 $s$의 유리함수체 $K(s)$가 있고, 그 (4)에 의해 $K$의 미분을 늘이고 $s' = a$인 미분과 $s' = as$인 미분이 있다. 앞의 것에서는 (나), 뒤의 것에서는 (다)가 성립한다. $s$는 $K$ 위에서 초월적이므로 $0$이 아니다.

(ii) (i)로 $s \ne 0$, $s' = as$인 리우빌 확대 $K(s)$를 잡는다. 미분체 $K(s)$와 그 원소 $\dfrac{b}{s}$에 다시 (i)을 쓰면 $w' = \dfrac{b}{s}$인 $K(s)$의 리우빌 확대 $K(s)(w)$가 있고, (2)에 의해 이것은 $K$의 리우빌 확대이다. $y = sw$로 두면
$$
\begin{aligned}
y' &= s'w + sw' \\
&= asw + b = ay + b
\end{aligned}
$$
이다.

(iii) 미분체 $E$와 $a \in E$에 (i)을 쓰면 $s \ne 0$, $s' = as$인 $E$의 미분 확대체 $E_1 = E(s)$가 있다. $w = \dfrac{y}{s} \in E_1$로 두면 몫의 미분에 의해
$$
\begin{aligned}
w' &= \frac{y's - ys'}{s^2} \\
&= \frac{(ay + b)s - ays}{s^2} = \frac{b}{s}
\end{aligned}
$$
이다. $E_1$의 부분체의 열 $K \subseteq K(s) \subseteq K(s)(w)$에서 $\dfrac{s'}{s} = a \in K$이고 $w' \in K(s)$이다. (1)에 의해 $K(s)(w)$는 $K$의 리우빌 확대이고, $y = sw$는 그 원소이다.
:::

## 예시와 반례

:::example[$\exp(-z^2)$의 원시함수]
$\operatorname{Mer}(\mathbb{C})$는 [[field-of-meromorphic-functions|유리형 함수의 체]]의 미분체입니다. $z$에서의 값이 $\exp(-z^2)$인 정함수를 $g$라 하면 $g' = -2zg$입니다. [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $f' = g$인 정함수 $f$가 있습니다. 열
$$
\begin{aligned}
\mathbb{C}(z) &\subseteq \mathbb{C}(z)(g) \\
&\subseteq \mathbb{C}(z)(g)(f)
\end{aligned}
$$
에서 첫 단계는 $\dfrac{g'}{g} = -2z$이므로 (다)이고, 둘째 단계는 $f' = g$이므로 (나)입니다. (1)에 의해 $\mathbb{C}(z)(g, f)$는 $\mathbb{C}(z)$의 리우빌 확대입니다. $f$는 이계 방정식 $f'' + 2zf' = 0$도 만족하므로, 이 방정식은 상수함수가 아닌 리우빌 해를 갖습니다.
:::

:::example[$y' = \dfrac{1}{2z}y + 1$의 해]
오른쪽 반평면 $G = \{z \in \mathbb{C} : \operatorname{Re} z > 0\}$에서 생각합니다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (8)에 의해 주 로그 $\operatorname{Log}$는 $G$에서 $z$의 정칙 로그이므로, $s(z) = \exp\bigl(\tfrac{1}{2}\operatorname{Log} z\bigr)$인 정칙함수 $s$는 $s^2 = z$를 만족합니다. 미분하면 $2ss' = 1$이므로 $s' = \dfrac{1}{2s} = \dfrac{1}{2z}s$입니다. $w' = \dfrac{1}{s}$인 $w$로 $w = 2s$를 잡으면 $w' = 2s' = \dfrac{1}{s}$로 맞고, $y = sw = 2s^2 = 2z$입니다. 실제로 $y' = 2$이고 $\dfrac{1}{2z} \cdot 2z + 1 = 2$입니다. 이 해는 처음부터 $\mathbb{C}(z)$의 원소였습니다. (4)의 방법은 해를 언제나 찾아 주지만, 그 해가 더 작은 체에 있는지는 말해 주지 않습니다.
:::

:::counterexample[상수가 늘지 않는다는 추측: $t' = 0$인 유리함수체]
$K = \mathbb{C}(z)$ 위의 $t$의 유리함수체 $K(t)$에 $t' = 0$인 미분을 줍니다. $t' = 0 \in K$이므로 (나)가 성립하고 $K(t)$는 $K$의 리우빌 확대입니다. 그런데 $t$는 $K$에 없던 상수입니다. 정의가 상수에 관한 조건을 두지 않으므로 이런 확대도 셈에 넣습니다.
:::

:::counterexample[대수적이면 된다는 추측: 유리수체 위에서 대수적인 복소수의 체]
$\mathbb{C}$에 모든 원소의 미분이 $0$인 미분을 주고 $K = \iota(\mathbb{Q})$로 둡니다. $K$ 위에서 대수적인 복소수 전체를 $L$이라 하면 $L$은 $\mathbb{C}$의 부분체입니다([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (6)). $L$의 원소는 모두 $K$ 위에서 대수적이지만 $L$은 $K$의 리우빌 확대가 아닙니다. 탑이 있다면 $t_1, \dots, t_n \in L$이 모두 대수적이므로 $L = K(t_1, \dots, t_n)$은 같은 항목의 (4)에 의해 $K$의 유한 확대입니다. 그러면 그 (3)에 의해 $L$의 원소의 차수가 모두 $[L : K]$ 이하입니다. 그런데 $m > [L : K]$인 자연수 $m$을 잡으면, $X^m - 2$가 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 기약이므로 $\sqrt[m]{2} \in L$의 차수가 $m$입니다. 단계의 수가 유한해야 한다는 조건이 빠질 수 없습니다.
:::

## 확인 질문

:::check[(나)에서 $t_i' = 0$이면 $t_i$는 어떤 원소인가?]
상수입니다. $t_i$가 이미 $K_{i-1}$의 원소이면 $K_i = K_{i-1}$이고 아무것도 늘지 않습니다. $K_{i-1}$에 없는 상수이면 상수체가 커집니다. $t_i \ne 0$이면 이런 $t_i$는 (다)도 만족합니다.
:::

:::check[$y'' = y$는 $\mathbb{C}(z)$ 위에서 $0$ 아닌 리우빌 해를 갖는가?]
갖습니다. (4)의 (i)로 $s \ne 0$이고 $s' = s$인 리우빌 확대를 잡으면 $s'' = s' = s$입니다. 이계 방정식의 해를 일계 방정식의 해 가운데에서 찾은 것입니다.
:::
