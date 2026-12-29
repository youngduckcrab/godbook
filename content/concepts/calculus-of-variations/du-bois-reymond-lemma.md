---
title: 뒤부아레몽 보조정리
title_en: Du Bois-Reymond Lemma
aliases: [뒤부아레몽의 보조정리, 뒤 부아레몽 보조정리, 상수 판정 보조정리, du Bois-Reymond lemma, DuBois-Reymond lemma, fundamental lemma of du Bois-Reymond]
kind: lemma
field: calculus-of-variations
msc: ["49K05", "26A42"]
level: undergrad
summary: 끝점에서 0 인 함수의 도함수를 곱해 적분하면 늘 0 이 되는 조각마다 연속인 함수는 상수임을 증명한다. 여기에 다른 함수의 항을 더한 꼴에서는, 미분가능하다고 가정하지 않은 함수가 다른 함수의 적분으로 나타난다.
requires: [piecewise-c1-function, rounding-corners, fundamental-lemma-of-the-calculus-of-variations, continuously-differentiable]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.2 Local extrema of functionals, Lemma 2.10 (DuBois-Reymond) (p.5)"
    checked: original
    note: "출처의 진술은 f 가 연속이고 g 가 C¹ 일 때, 끝점에서 0 인 모든 C¹ 함수 μ 에서 fμ + gμ′ 의 적분이 0 이면 g′ = −f 라는 것이고, 증명은 다른 문헌으로 미룬다. 이 항목에서는 두 글자의 자리가 바뀌어, μ′ 에 곱하는 함수가 f 이고 μ 에 곱하는 함수가 g 이다. 이 항목은 μ′ 에 곱하는 함수가 미분가능하다고 가정하지 않고 조각마다 연속이라고만 하며, 미분가능은 (4)의 결론이다. 부호는 (4)의 도함수의 식이 g 인 꼴이 되도록 두었다. 출처의 결론은 g′ = −f 로 적혀 있는데, 부분적분 ∫gμ′ = −∫g′μ 와 바로 앞의 보조정리에서 나오는 식은 g′ = f 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$, 조각마다 연속인 함수와 그 한쪽 값, 적분은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $a < b$이고 $f$, $g$는 $[a, b]$ 위의 조각마다 연속인 함수이다.

1. (상수) 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\int_a^b f\eta' = 0$인 것은 정확히, 어떤 실수 $C$가 있어 $f$가 연속인 모든 점 $x$에서 $f(x) = C$일 때이다. 이때 $C = \dfrac{1}{b - a}\displaystyle\int_a^b f$이다.
2. (적분으로 나타내기) 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\int_a^b (g\eta + f\eta') = 0$인 것은 정확히, 어떤 실수 $C$가 있어 $f$가 연속인 모든 점 $x$에서
   $$
   f(x) = C + \int_a^x g
   $$
   일 때이다. 그런 $C$는 하나뿐이다.
3. (연속미분가능한 $\eta$로 충분하다) (1)과 (2)에서 "모든 $\eta \in \mathsf{PC}^1_0[a, b]$"를 "[[continuously-differentiable|연속미분가능]]하고 $\eta(a) = \eta(b) = 0$인 모든 $\eta : [a, b] \to \mathbb{R}$"로 바꾸어도 된다.
4. (한쪽 값과 미분가능) (2)의 $C$가 있다고 하자.
   - (i) $a \le c < b$이면 $f(c+) = C + \int_a^c g$이고, $a < c \le b$이면 $f(c-) = C + \int_a^c g$이다. 특히 $a < c < b$이면 $f(c-) = f(c+)$이다.
   - (ii) $f$가 $[a, b]$ 위의 연속함수이면 $f \in \mathsf{PC}^1[a, b]$이고 $f'(c\pm) = g(c\pm)$이며, $g$가 연속인 모든 점 $x$에서 $f'(x) = g(x)$이다. 여기에 더해 $g$도 $[a, b]$ 위의 연속함수이면 $f$는 연속미분가능하고 $f' = g$이다.
:::

:::english
Let $f$ and $g$ be piecewise continuous on $[a,b]$. Then $\int_a^b f\eta'=0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$ if and only if $f$ is equal to a constant at its points of continuity. More generally, $\int_a^b(g\eta+f\eta')=0$ for all such $\eta$ if and only if there is a constant $C$ with $f(x)=C+\int_a^x g$ at every point of continuity of $f$. It is enough to test with continuously differentiable $\eta$. In particular the one-sided values of $f$ agree at every interior point, and if $f$ and $g$ are continuous on $[a,b]$, then $f$ is continuously differentiable with $f'=g$.
:::

## 직관

[[fundamental-lemma-of-the-calculus-of-variations|변분법의 기본 보조정리]]에서는 $f$에 $\eta$를 곱했고 결론은 $f = 0$이었습니다. 여기서는 $\eta'$을 곱합니다. $\eta$의 두 끝이 $0$이므로 $\eta'$의 적분은 언제나 $0$입니다. 그래서 $f$가 상수이면 조건이 저절로 성립하고, 상수가 아닌 $f$만 걸러집니다.

(2)에서 $g\eta$를 부분적분하면 $g$의 적분이 $f$ 쪽으로 옮겨 가 (1)의 꼴이 됩니다. 거꾸로 $f\eta'$을 부분적분해 $f'$을 만들고 싶지만, $f$가 미분가능한지 모르므로 그렇게 할 수 없습니다. 적분하는 방향으로만 옮기면 아무 가정이 없어도 되고, 미분가능은 마지막에 결론으로 나옵니다. 이것이 이 보조정리의 요점입니다.

## 증명

:::idea
$f$에서 평균 $C$를 뺀 함수의 적분을 $\eta$로 잡는다. 그러면 $\eta' = f - C$이고 $\int_a^b f\eta'$이 $\int_a^b (f - C)^2$이 된다.
:::

:::hint
(2)에서는 $\Gamma(x) = \int_a^x g$로 두고 $\int_a^b g\eta$를 부분적분하라.
:::

:::hint
(3)에서는 $\eta$의 꺾인 점을 다듬은 함수에 조건을 쓰고 다듬는 구간의 길이를 $0$으로 보내라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** $f$가 연속인 모든 점에서 $f(x) = C$이면 유한 개의 점을 빼고 $f(x) = C$이므로, 조각 (3)과 (6)에 의해 $\int_a^b f\eta' = C(\eta(b) - \eta(a)) = 0$이고 $\int_a^b f = C(b - a)$이다.

거꾸로 왼쪽의 조건을 가정하고 $C = \frac{1}{b - a}\int_a^b f$로 둔다. $\eta(x) = \int_a^x (f - C)$로 정하면 조각 (7)에 의해 $\eta \in \mathsf{PC}^1[a, b]$이고, $\eta(a) = 0$, $\eta(b) = \int_a^b f - C(b - a) = 0$이며, 유한 개의 점을 빼고 $\eta'(x) = f(x) - C$이다. $\int_a^b \eta' = 0$이므로
$$
\begin{aligned}
0 &= \int_a^b f\eta' - C\int_a^b \eta' \\
&= \int_a^b (f - C)^2
\end{aligned}
$$
이다. 조각 (4)에 의해 $f$가 연속인 모든 점에서 $f(x) = C$이다.

**(2).** $\Gamma(x) = \int_a^x g$로 두면 조각 (7)에 의해 $\Gamma \in \mathsf{PC}^1[a, b]$이고 유한 개의 점을 빼고 $\Gamma' = g$이다. $\eta \in \mathsf{PC}^1_0[a, b]$이면 조각 (10)에 의해 $\int_a^b g\eta = -\int_a^b \Gamma\eta'$이므로
$$
\int_a^b (g\eta + f\eta') = \int_a^b (f - \Gamma)\eta'
$$
이다. $\Gamma$는 연속이므로 $f - \Gamma$는 조각마다 연속이고, 연속인 점은 $f$와 같다. (1)을 $f - \Gamma$에 쓰면 된다. $C$는 $f - \Gamma$의 적분으로 정해지므로 하나뿐이다.

**(3).** $\eta$에 관한 조건이 연속미분가능한 것에서만 성립한다고 하자. $\eta \in \mathsf{PC}^1_0[a, b]$라 하고, 조각 (1)의 (ii)에 의해 유한 개의 점을 빼고 $|f| \le N$, $|g| \le N$이며 $\eta$의 꺾인 점이 아닌 모든 점에서 $|\eta'| \le M$인 실수 $N$, $M$을 잡는다. $0 < \varepsilon \le 1$에 대하여 [[rounding-corners|꺾인 점 다듬기]]의 (1)로 $\eta$를 다듬은 $\psi$는 연속미분가능하고 $\psi(a) = \psi(b) = 0$이므로 $\int_a^b (g\psi + f\psi') = 0$이다. $\psi$와 $\eta$는 길이의 합이 $\varepsilon$ 이하인 닫힌구간들 밖에서 같으므로
$$
\begin{aligned}
&\Bigl|\int_a^b (g\eta + f\eta')\Bigr| \\
&\quad = \Bigl|\int_a^b \bigl(g(\eta - \psi) + f(\eta' - \psi')\bigr)\Bigr| \\
&\quad \le N\bigl(3M\varepsilon + \tfrac{9}{2}M\bigr)\varepsilon \\
&\quad \le 8NM\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 왼쪽은 $0$이다. 따라서 조건은 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 성립한다. (1)은 $g = 0$인 경우이다.

**(4).** $f$가 연속이 아닌 점은 유한 개이다. $f$는 유한 개의 점을 빼고 연속함수 $C + \Gamma$와 같으므로 두 함수의 한쪽 극한이 같다. 이것이 (i)이다. $f$가 $[a, b]$에서 연속이면 모든 점에서 $f = C + \Gamma$이므로 나머지는 조각 (7)이다. $g$도 $[a, b]$에서 연속이면 $f$는 꺾인 점을 갖지 않으므로 조각 (5)의 (iii)에 의해 연속미분가능하다.
:::

## 예시와 반례

:::example[상수가 아닌 함수를 걸러 내는 $\eta$]
$[0, 1]$에서 $f(x) = x$이면 평균은 $C = 1/2$이고, 증명의 $\eta$는 $\eta(x) = \int_0^x (t - \tfrac{1}{2})\,dt = \tfrac{1}{2}(x^2 - x)$입니다. $\int_0^1 f\eta' = \int_0^1 (x^2 - \tfrac{x}{2})\,dx = \tfrac{1}{3} - \tfrac{1}{4} = \tfrac{1}{12}$로 $0$이 아닙니다. $\int_0^1 (x - \tfrac{1}{2})^2\,dx = \tfrac{1}{12}$과 같습니다.
:::

:::example[꺾이는 함수가 나오는 경우]
$[-1, 1]$에서 $x < 0$이면 $g(x) = -1$, $x > 0$이면 $g(x) = 1$이라 합시다. $f$가 연속이고 (2)의 조건을 만족하면 $f(x) = C + \int_{-1}^x g = C - 1 + |x|$입니다. $f$는 $0$에서 미분가능하지 않지만 조각마다 연속미분가능합니다. $g$의 불연속이 $f$의 꺾인 점으로 옮겨 갑니다.
:::

:::counterexample[끝점에서 $0$이라는 조건을 빼면]
$\eta(a) = \eta(b) = 0$을 요구하지 않고 모든 $\eta \in \mathsf{PC}^1[a, b]$에서 $\int_a^b f\eta' = 0$을 요구하면 상수함수 $f = 1$도 조건을 만족하지 않습니다. $\eta(x) = x$에서 적분이 $b - a$이기 때문입니다. 이때는 $f$가 연속인 모든 점에서 $0$이어야 합니다.
:::

## 확인 질문

:::check[(2)의 $g$에 상수함수 $0$을 넣으면 무엇이 되는가?]
$\int_a^x g = 0$이므로 $f(x) = C$가 되어 (1)입니다. (2)는 (1)의 확장이고, 증명은 거꾸로 (1)에서 (2)를 얻습니다.
:::

:::check[$f$가 연속미분가능하다고 미리 가정하면 (2)를 더 짧게 얻을 수 있는가?]
그렇습니다. $\int_a^b f\eta' = -\int_a^b f'\eta$이므로 조건은 $\int_a^b (g - f')\eta = 0$이 되고, 변분법의 기본 보조정리에 의해 $g$가 연속인 점에서 $f' = g$입니다. 그러나 $f$의 미분가능은 미리 알 수 없을 때가 많습니다. 이 보조정리는 그 가정을 없앱니다.
:::
