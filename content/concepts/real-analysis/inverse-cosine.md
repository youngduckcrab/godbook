---
title: 아크코사인
title_en: Inverse Cosine
aliases: [arccos, 역코사인, 코사인의 역함수, arccosine, inverse cosine]
kind: definition
field: real-analysis
msc: ["26A09", "33B10"]
level: undergrad
summary: "코사인은 닫힌구간 [0, π] 에서 순감소이고 그 상은 [−1, 1] 이므로, 이 구간으로 제한한 코사인의 역함수 arccos : [−1, 1] → [0, π] 가 있다. arccos y 는 코사인 값이 y 인 [0, π] 의 하나뿐인 수이고, sin(arccos y) 는 1 − y² 의 제곱근이며, arccos 는 −1 < y < 1 에서 미분가능하고 그 미분계수는 1 − y² 의 제곱근의 역수에 −1 을 곱한 것이다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, square-root-exists, real-valued-function, function, injective-surjective-bijective, inverse-function, continuous-function, intermediate-value-theorem, derivative, continuously-differentiable, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, trigonometric-values-and-pi-estimates]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.4절 11.4.4소절 Exercises, Exercise 11.4.11 (p.168)"
    checked: original
    note: "출처는 아크코사인을 정의하지 않는다. 같은 쪽의 Exercise 11.4.11(p.168)은 (−π/2, π/2) 에서 sin 과 tan 이 순증가임을 보여 역함수 arcsin, arctan 이 있다고 하고, 그 미분계수 1/√(1 − x²), 1/(1 + x²) 를 보이라고 한다. 이 항목은 같은 길을 코사인과 [0, π] 에서 밟은 것이고, (1)의 순감소는 원주율 항목의 (2)와 cos(π − x) = −cos x 로 보인다."
  - ref: lebl-basic-analysis
    loc: "7.1절 Metric spaces, Example 7.1.9 (p.260)"
    checked: original
    note: "출처 Example 7.1.9(p.260)는 단위구면 위의 두 점 사이의 대원 거리를 d(x, y) = arccos(x₁y₁ + x₂y₂ + x₃y₃) 로 적으면서 arccos 를 정의 없이 쓴다. 이 항목은 그런 쓰임의 arccos 를 복소수 강의의 코사인으로 정의한다."
  - ref: shifrin-differential-geometry
    loc: "1.3 Some Global Results, EXERCISES 1.3, 연습문제 1.b (p.31); 2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Proposition 4.2 의 증명 (p.70)"
    checked: original
    note: "출처는 아크코사인을 정의하지 않고 연습문제 1.b(p.31)에서 단위구면 위의 두 점 P, Q 사이의 가장 짧은 길의 길이를 arccos(P · Q) 로 적는다. Proposition 4.2 의 증명(p.70)은 두 벡터 X, Y 사이의 각 θ 를 'the famous formula cos θ = X · Y/‖X‖‖Y‖' 로 잰다. 그런 각이 [0, π] 의 하나뿐인 수로 정해진다는 것이 이 항목의 정의와 (1)의 (iv)이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
코사인 $\cos$와 사인 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 닫힌구간과 열린구간은 [[interval]]의 것이고, 실함수와 제한은 [[real-valued-function]]의 것이며, 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 전단사는 [[injective-surjective-bijective|단사·전사·전단사]], 역함수는 [[inverse-function]]의 것이다. 연속과 연속함수는 [[continuous-function]]의 것이고, 미분가능, 미분계수, 도함수는 [[derivative]]의 것이며, 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists]]의 것이다.

**아크코사인.** 아래 (1)의 (iv)에 의해, $\cos$를 $[0, \pi]$로 제한하고 공역을 $[-1, 1]$로 둔 함수 $[0, \pi] \to [-1, 1]$은 전단사이다. 그 역함수를 $\arccos : [-1, 1] \to [0, \pi]$로 쓰고 **아크코사인**(arccosine, inverse cosine)이라 한다. 곧 $-1 \le y \le 1$인 실수 $y$와 $0 \le \theta \le \pi$인 실수 $\theta$에 대하여, $\arccos y = \theta$인 것은 정확히 $\cos \theta = y$일 때이다. $[-1, 1] \subseteq \mathbb{R}$이고 $[0, \pi] \subseteq \mathbb{R}$이므로 $\arccos$는 $[-1, 1]$ 위의 실함수이기도 하다. 인수가 글자 하나나 수 하나가 아니면 $\arccos(-y)$, $\arccos(1/2)$처럼 괄호를 친다. $-1 \le y \le 1$이 아닌 실수 $y$에서는 $\arccos y$를 정의하지 않는다.

다음이 성립한다. 아래에서 $x$는 실수이다.

1. (코사인의 $[0, \pi]$ 위의 모양)
   - (i) $\cos$는 $[0, \pi]$에서 순감소이다. 곧 $0 \le x < x' \le \pi$인 실수 $x$, $x'$에서 $\cos x' < \cos x$이다.
   - (ii) $0 < x < \pi$이면 $0 < \sin x$이다. $\sin 0 = \sin \pi = 0$이다.
   - (iii) $\cos(\pi - x) = -\cos x$이고 $\sin(\pi - x) = \sin x$이다.
   - (iv) $\cos 0 = 1$, $\cos(\pi / 2) = 0$, $\cos \pi = -1$이다. $\cos$를 $[0, \pi]$로 제한하고 공역을 $[-1, 1]$로 둔 함수 $[0, \pi] \to [-1, 1]$은 전단사이다.
2. (역함수의 등식) $-1 \le y \le 1$이면 $0 \le \arccos y \le \pi$이고 $\cos(\arccos y) = y$이다. $0 \le \theta \le \pi$이면 $\arccos(\cos \theta) = \theta$이다.
3. (값) $\arccos 1 = 0$, $\arccos 0 = \pi / 2$, $\arccos(-1) = \pi$이다. $-1 \le y \le 1$이면 $\arccos(-y) = \pi - \arccos y$이다.
4. (사인 값)
   - (i) $-1 \le y \le 1$이면 $0 \le 1 - y^2$이고 $\sin(\arccos y) = \sqrt{1 - y^2}$이다.
   - (ii) $a$, $b$가 $a^2 + b^2 = 1$인 실수이면 $-1 \le a \le 1$이다. $0 \le b$이면 $\cos \theta = a$이고 $\sin \theta = b$인 $[0, \pi]$의 원소 $\theta$가 정확히 하나 있고, 그것은 $\arccos a$이다. $b < 0$이면 $\theta = -\arccos a$가 $\cos \theta = a$와 $\sin \theta = b$를 만족한다.
5. (단조와 연속) $\arccos$는 $[-1, 1]$ 위의 순감소인 연속함수이다. $-1 \le y \le 1$이면, $\arccos y < \pi / 2$인 것은 정확히 $0 < y$일 때이고 $\pi / 2 < \arccos y$인 것은 정확히 $y < 0$일 때이다.
6. (미분)
   - (i) $-1 < y < 1$이면 $\arccos$는 $y$에서 미분가능하고
     $$
     \arccos'(y) = -\bigl(\sqrt{1 - y^2}\bigr)^{-1}
     $$
     이다.
   - (ii) $\arccos$를 열린구간 $(-1, 1)$로 제한한 함수는 연속미분가능하다.
   - (iii) $\arccos$는 $1$에서도 $-1$에서도 미분가능하지 않다.
:::

:::english
The cosine $\cos$ and the sine $\sin$ are those of the entry on cosine and sine, and $\pi$ is that of the entry on pi. Closed and open intervals are those of their entry, real-valued functions and restrictions are those of their entry, and strictly decreasing functions are those of the entry on derivatives and monotonicity. Bijections and inverse functions are those of their entries. Continuity and continuous functions, differentiability, derivatives at a point and derivative functions, and continuous differentiability are those of their entries. The square root $\sqrt{a}$ is that of its entry.

**Inverse cosine.** By (1)(iv) below, the function $[0, \pi] \to [-1, 1]$ obtained by restricting $\cos$ to $[0, \pi]$ and taking $[-1, 1]$ as codomain is a bijection. Its inverse is written $\arccos : [-1, 1] \to [0, \pi]$ and called the **arccosine** (inverse cosine). That is, for a real number $y$ with $-1 \le y \le 1$ and a real number $\theta$ with $0 \le \theta \le \pi$, we have $\arccos y = \theta$ if and only if $\cos \theta = y$. Since $[-1, 1] \subseteq \mathbb{R}$ and $[0, \pi] \subseteq \mathbb{R}$, $\arccos$ is also a real-valued function on $[-1, 1]$. When the argument is not a single letter or a single number, we use parentheses, as in $\arccos(-y)$ and $\arccos(1/2)$. For a real number $y$ not satisfying $-1 \le y \le 1$, $\arccos y$ is not defined.

The following hold. Below, $x$ is a real number.

1. (The shape of cosine on $[0, \pi]$)
   - (i) $\cos$ is strictly decreasing on $[0, \pi]$. That is, for real numbers $x$, $x'$ with $0 \le x < x' \le \pi$ we have $\cos x' < \cos x$.
   - (ii) If $0 < x < \pi$, then $0 < \sin x$. Also $\sin 0 = \sin \pi = 0$.
   - (iii) $\cos(\pi - x) = -\cos x$ and $\sin(\pi - x) = \sin x$.
   - (iv) $\cos 0 = 1$, $\cos(\pi / 2) = 0$, and $\cos \pi = -1$. The function $[0, \pi] \to [-1, 1]$ obtained by restricting $\cos$ to $[0, \pi]$ and taking $[-1, 1]$ as codomain is a bijection.
2. (Inverse identities) If $-1 \le y \le 1$, then $0 \le \arccos y \le \pi$ and $\cos(\arccos y) = y$. If $0 \le \theta \le \pi$, then $\arccos(\cos \theta) = \theta$.
3. (Values) $\arccos 1 = 0$, $\arccos 0 = \pi / 2$, and $\arccos(-1) = \pi$. If $-1 \le y \le 1$, then $\arccos(-y) = \pi - \arccos y$.
4. (Sine values)
   - (i) If $-1 \le y \le 1$, then $0 \le 1 - y^2$ and $\sin(\arccos y) = \sqrt{1 - y^2}$.
   - (ii) If $a$, $b$ are real numbers with $a^2 + b^2 = 1$, then $-1 \le a \le 1$. If $0 \le b$, there is exactly one element $\theta$ of $[0, \pi]$ with $\cos \theta = a$ and $\sin \theta = b$, namely $\arccos a$. If $b < 0$, then $\theta = -\arccos a$ satisfies $\cos \theta = a$ and $\sin \theta = b$.
5. (Monotonicity and continuity) $\arccos$ is a strictly decreasing continuous function on $[-1, 1]$. For $-1 \le y \le 1$, we have $\arccos y < \pi / 2$ if and only if $0 < y$, and $\pi / 2 < \arccos y$ if and only if $y < 0$.
6. (Differentiation)
   - (i) If $-1 < y < 1$, then $\arccos$ is differentiable at $y$ and
     $$
     \arccos'(y) = -\bigl(\sqrt{1 - y^2}\bigr)^{-1}.
     $$
   - (ii) The restriction of $\arccos$ to the open interval $(-1, 1)$ is continuously differentiable.
   - (iii) $\arccos$ is differentiable neither at $1$ nor at $-1$.
:::

## 직관

코사인은 실수 전체에서 $-1$과 $1$ 사이의 값을 되풀이해서 가지므로, "코사인 값이 $y$인 수"는 하나로 정해지지 않습니다. 그래서 코사인이 한 번만 지나가는 구간을 골라 그 위에서만 거꾸로 읽습니다. $[0, \pi]$에서 코사인은 $1$에서 출발해 $\pi / 2$에서 $0$을 지나 $-1$까지 줄곧 줄어들고, $-1$과 $1$ 사이의 모든 값을 꼭 한 번씩 지납니다. $\arccos y$는 그 길에서 값 $y$를 지나는 자리입니다.

$[0, \pi]$를 고른 까닭은 이 구간에서 사인이 $0$ 이상이라는 데 있습니다((1)의 (ii)). 단위원 위의 점 $(a, b)$를 $(\cos \theta, \sin \theta)$로 쓸 때, 윗반원($0 \le b$)의 점은 $[0, \pi]$의 $\theta$ 하나로 꼭 한 번 적힙니다((4)의 (ii)). 그래서 $\sin(\arccos y)$는 두 후보 $\pm\sqrt{1 - y^2}$ 가운데 $0$ 이상인 쪽입니다.

미분계수의 식 $-\bigl(\sqrt{1 - y^2}\bigr)^{-1}$은 역함수의 미분 $1/\cos'(\theta) = -1/\sin \theta$에 (4)의 (i)을 넣은 것입니다. $y$가 $1$이나 $-1$이면 대응하는 $\theta$는 $0$이나 $\pi$이고 거기서 $\cos'(\theta) = -\sin \theta = 0$이므로, 코사인의 그래프가 수평으로 지나가는 곳을 거꾸로 읽으면 기울기가 한없이 가팔라져 미분계수가 없습니다((6)의 (iii)).

## 성질의 증명

:::proof
"원주율 (2)"처럼 쓴 것은 [[definition-of-pi|원주율]]의 번호이고, "주기성 (2)"는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]], "코사인과 사인 (3)"은 [[cosine-and-sine|코사인과 사인]], "도함수 (1)"은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]], "역함수 (2)"는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]], "역함수의 미분 (1)"은 [[derivative-of-inverse-function|역함수의 미분]]의 번호이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]에 의한다. 원주율 (4)에 의해 $2 < \pi$이므로 $0 < \pi / 2 < \pi$이다.

**1의 (iii)의 증명.** 주기성 (2)에서 $x$ 자리에 $-x$를 넣으면 $\cos(-x + \pi) = -\cos(-x)$이고 $\sin(-x + \pi) = -\sin(-x)$이다. 코사인과 사인 (3)에 의해 $\cos(-x) = \cos x$이고 $\sin(-x) = -\sin x$이므로 $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$이다.

**1의 (i)의 증명.** $0 \le x < x' \le \pi$라 하자. 세 경우로 나눈다.

- $x' \le \pi / 2$인 경우: 원주율 (1)에 의해 $\pi / 2 < 2$이므로 $0 \le x < x' \le 2$이고, 원주율 (2)의 (i)에 의해 $\cos x' < \cos x$이다.
- $\pi / 2 \le x$인 경우: $0 \le \pi - x' < \pi - x \le \pi / 2$이므로 앞의 경우에 의해 $\cos(\pi - x) < \cos(\pi - x')$이다. (iii)에 의해 이것은 $-\cos x < -\cos x'$, 곧 $\cos x' < \cos x$이다.
- $x < \pi / 2 < x'$인 경우: 원주율 (2)의 (ii)에 의해 $0 < \cos x$이다. $0 \le \pi - x' < \pi / 2$이므로 같은 곳에 의해 $0 < \cos(\pi - x')$이고, (iii)에 의해 $\cos x' = -\cos(\pi - x') < 0$이다. 따라서 $\cos x' < 0 < \cos x$이다.

$x' \le \pi / 2$가 아니면 $\pi / 2 < x'$이고, 이때 $\pi / 2 \le x$이거나 $x < \pi / 2 < x'$이므로 세 경우가 모든 경우를 덮는다.

**1의 (ii)의 증명.** $0 < x \le \pi / 2$이면 원주율 (3)의 (i)에 의해 $0 < \sin x$이다. $\pi / 2 < x < \pi$이면 $0 < \pi - x < \pi / 2$이므로 앞 문장과 (iii)에 의해 $0 < \sin(\pi - x) = \sin x$이다. 코사인과 사인 (2)에 의해 $\sin 0 = 0$이고, 주기성 (1)에 의해 $\sin \pi = 0$이다.

**1의 (iv)의 증명.** $\cos 0 = 1$은 코사인과 사인 (2), $\cos(\pi / 2) = 0$은 원주율 (1), $\cos \pi = -1$은 주기성 (1)이다. $\cos$를 $[0, \pi]$로 제한한 실함수를 $c$라 하자. 코사인과 사인 (4)에 의해 $c$의 값은 $[-1, 1]$에 들므로 $c$를 $c : [0, \pi] \to [-1, 1]$로 선언할 수 있다([[function]]). (i)에 의해 $c$는 순감소이므로 역함수 (2)에 의해 단사이다. 도함수 (1)에 의해 $\cos$는 연속함수이므로 [[continuous-function]]의 (5)에 의해 $c$는 연속이다. $-1 \le y \le 1$이면 $c(\pi) = -1 \le y \le 1 = c(0)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $c(\theta) = y$인 $\theta \in [0, \pi]$가 있다. 따라서 $c$는 전사이고 전단사이다.

**2의 증명.** 정의에 의해 $\arccos y \in [0, \pi]$이고, $\theta = \arccos y$로 두면 정의의 "정확히 ~일 때"에 의해 $\cos \theta = y$이다. $0 \le \theta \le \pi$이면 (1)의 (iv)의 증명의 $c$에 대하여 $y = \cos \theta = c(\theta) \in [-1, 1]$이고, 정의에 의해 $\arccos y = \theta$이다.

**3의 증명.** (1)의 (iv)의 세 값과 (2)의 둘째 문장에 의해 $\arccos 1 = 0$, $\arccos 0 = \pi / 2$, $\arccos(-1) = \pi$이다. $-1 \le y \le 1$이면 $-1 \le -y \le 1$이다. $\theta = \arccos y$로 두면 $0 \le \pi - \theta \le \pi$이고, (1)의 (iii)과 (2)에 의해 $\cos(\pi - \theta) = -\cos \theta = -y$이므로 정의에 의해 $\arccos(-y) = \pi - \theta$이다.

**4의 증명.** (i) $\theta = \arccos y$, $s = \sin \theta$로 두자. 코사인과 사인 (4)와 (2)에 의해 $y^2 + s^2 = (\cos \theta)^2 + (\sin \theta)^2 = 1$이므로 $s^2 = 1 - y^2$이고, $0 \le ss$([[order-properties-of-reals]]의 (5)의 (iii))이므로 $0 \le 1 - y^2$이다. $0 \le \theta \le \pi$이므로 (1)의 (ii)에 의해 $0 \le s$이다. [[square-root-exists|제곱근]]의 (1)의 유일성에 의해 $s = \sqrt{1 - y^2}$이다.

(ii) $b^2 \ge 0$이므로 $a^2 = 1 - b^2 \le 1$이고, [[absolute-value]]의 (5)에 의해 $|a|\,|a| = a^2 \le 1 \cdot 1$이며 $0 \le |a|$이므로 [[order-properties-of-reals]]의 (7)의 (iii)에 의해 $|a| \le 1$, 곧 [[absolute-value]]의 (7)에 의해 $-1 \le a \le 1$이다. $0 \le b$라 하자. $b^2 = 1 - a^2$이고 $0 \le b$이므로 제곱근의 (1)에 의해 $b = \sqrt{1 - a^2}$이다. $\theta = \arccos a$이면 (2)와 (i)에 의해 $\cos \theta = a$, $\sin \theta = \sqrt{1 - a^2} = b$이다. $[0, \pi]$의 원소 $\theta'$이 $\cos \theta' = a$를 만족하면 정의에 의해 $\theta' = \arccos a$이므로 그런 원소는 하나뿐이다. $b < 0$이라 하자. 위와 같이 $b^2 = 1 - a^2$이고 $0 \le -b$이므로 $-b = \sqrt{1 - a^2}$이다. $\theta = -\arccos a$로 두면 코사인과 사인 (3)과 (i)에 의해 $\cos \theta = \cos(\arccos a) = a$이고 $\sin \theta = -\sin(\arccos a) = -\sqrt{1 - a^2} = b$이다.

**5의 증명.** (1)의 (iv)의 증명의 $c$는 순감소이므로 역함수 (2)에 의해 그 역함수 $\arccos$는 순감소이고, $[0, \pi]$는 구간이므로 역함수 (3)에 의해 $\arccos$는 연속함수이다. $\arccos 0 = \pi / 2$이므로 역함수 (1)을 순감소인 $\arccos$에 쓰면, $0 < y$인 것은 정확히 $\arccos y < \arccos 0 = \pi / 2$일 때이고, $y < 0$인 것은 정확히 $\pi / 2 < \arccos y$일 때이다.

**6의 증명.** (i) $-1 < y < 1$이고 $x_0 = \arccos y$라 하자. $\cos 0 = 1 \ne y$이고 $\cos \pi = -1 \ne y$이므로 $x_0 \ne 0$, $x_0 \ne \pi$이고, 따라서 $0 < x_0 < \pi$이다. 도함수 (1)에 의해 $\cos$는 $x_0$에서 미분가능하고 $\cos'(x_0) = -\sin x_0$이므로, [[derivative]]의 (2)에 의해 $c$도 $x_0$에서 미분가능하고 $c'(x_0) = -\sin x_0$이다. (1)의 (ii)에 의해 $0 < \sin x_0$이므로 $c'(x_0) \ne 0$이다. $c : [0, \pi] \to [-1, 1]$은 순감소인 전사이므로 역함수의 미분 (1)에 의해 $\arccos$는 $c(x_0) = y$에서 미분가능하고, (4)의 (i)에 의해
$$
\begin{aligned}
\arccos'(y) &= c'(x_0)^{-1} = -(\sin x_0)^{-1} \\
&= -\bigl(\sqrt{1 - y^2}\bigr)^{-1}
\end{aligned}
$$
이다.

(ii) $\cos$를 $(0, \pi)$로 제한한 실함수를 $c_1$이라 하자. 도함수 (1)에 의해 $\sin$은 미분가능한 함수이고 그 도함수 $\cos$는 연속함수이므로 $\sin$은 연속미분가능하고, [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $-\sin = (-1)\sin$도 연속미분가능하며 그 (1)에 의해 연속함수이다. 그래서 $\cos$는 도함수 $-\sin$이 연속인 미분가능한 함수, 곧 연속미분가능하고, 같은 항목의 (2)에 의해 $c_1$도 연속미분가능하며 $c_1'(x) = -\sin x$이다. (1)의 (ii)에 의해 모든 $x \in (0, \pi)$에서 $c_1'(x) \ne 0$이다. $0 < x < \pi$이면 (1)의 (i)에 의해 $-1 = \cos \pi < \cos x < \cos 0 = 1$이므로 $c_1$의 값은 $(-1, 1)$에 들고, (i)의 증명에서처럼 $-1 < y < 1$이면 $\arccos y \in (0, \pi)$이고 $c_1(\arccos y) = y$이므로 $c_1 : (0, \pi) \to (-1, 1)$은 전사이다. $c_1$은 (1)의 (i)에 의해 순감소이다. 역함수의 미분 (2)에 의해 $c_1$의 역함수 $g : (-1, 1) \to (0, \pi)$는 연속미분가능하다. $-1 < y < 1$이면 $g(y) \in (0, \pi) \subseteq [0, \pi]$이고 $\cos g(y) = c_1(g(y)) = y$이므로 정의에 의해 $\arccos y = g(y)$이다. 곧 $\arccos$를 $(-1, 1)$로 제한한 함수는 $g$이고 연속미분가능하다.

(iii) $c$는 $0$과 $\pi$에서 미분가능하고, (i)의 증명과 같이 [[derivative]]의 (2)와 도함수 (1)에 의해 $c'(0) = -\sin 0 = 0$, $c'(\pi) = -\sin \pi = 0$이다. 역함수의 미분 (3)에 의해 $\arccos$는 $c(0) = 1$과 $c(\pi) = -1$에서 미분가능하지 않다. $\blacksquare$
:::

## 예시와 반례

:::example[arccos(1/2) 와 arccos(−√3/2) 구하기]
[[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\cos(\pi / 3) = 1/2$이고 $0 \le \pi / 3 \le \pi$이므로 (2)에 의해 $\arccos(1/2) = \pi / 3$이다. 같은 곳에 의해 $\cos(\pi / 6) = \sqrt{3}/2$이므로 $\arccos(\sqrt{3}/2) = \pi / 6$이고, (3)에 의해
$$
\arccos(-\sqrt{3}/2) = \pi - \pi / 6 = 5\pi / 6
$$
이다. (5)대로 양수 $1/2$의 값은 $\pi / 2$보다 작고 음수 $-\sqrt{3}/2$의 값은 $\pi / 2$보다 크다. (6)의 (i)에 의해 $\arccos'(1/2) = -\bigl(\sqrt{3/4}\bigr)^{-1} = -2/\sqrt{3}$이다.
:::

:::counterexample[x = −π/3 에서 arccos(cos x) 는 x 가 아니다]
(2)의 $\arccos(\cos \theta) = \theta$는 $0 \le \theta \le \pi$일 때만 말한다. $x = -\pi / 3$이면 코사인과 사인의 (3)에 의해 $\cos x = \cos(\pi / 3) = 1/2$이므로 $\arccos(\cos x) = \arccos(1/2) = \pi / 3$이고, 이것은 $x = -\pi / 3$이 아니다. 마찬가지로 $x = 2\pi$이면 $\cos x = 1$이므로 $\arccos(\cos x) = 0 \ne 2\pi$이다. $\arccos$는 $[0, \pi]$ 밖의 수를 값으로 갖지 않는다.
:::

## 확인 질문

:::check[$\sin(\arccos(5/13))$은 무엇인가?]
(4)의 (i)에 의해 $\sqrt{1 - 25/169} = \sqrt{144/169} = 12/13$입니다. $0 \le \arccos(5/13) \le \pi$이므로 사인 값은 음수가 아닙니다.
:::

:::check[$\arccos(-1/2)$는 무엇인가?]
$\cos(\pi / 3) = 1/2$이고 $0 \le \pi / 3 \le \pi$이므로 (2)에 의해 $\arccos(1/2) = \pi / 3$이고, (3)에 의해 $\arccos(-1/2) = \pi - \pi / 3 = 2\pi / 3$입니다.
:::
