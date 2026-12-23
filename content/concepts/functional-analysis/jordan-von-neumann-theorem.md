---
title: 요르단–폰 노이만 정리
title_en: Jordan–von Neumann Theorem
aliases: [평행사변형 법칙으로 내적 알아보기, 내적에서 온 노름, Jordan-von Neumann theorem, norms coming from an inner product]
kind: theorem
field: functional-analysis
msc: ["46C15", "46C05"]
level: undergrad
summary: 노름공간의 노름이 어떤 내적에서 온 것은 정확히 평행사변형 법칙이 성립할 때이고, 그 내적은 극화 항등식으로 하나로 정해진다는 정리이다. 덧셈을 지키는 것을 먼저 보이고 유리수배, 실수배, 복소수배로 넓혀 증명한다.
requires: [normed-space, inner-product-space, complex-inner-product-space, norm-in-inner-product-space, norm-in-complex-inner-product-space, rationals-are-dense, rational-and-irrational-numbers, mathematical-induction, dense-subset, closure-in-a-metric-space, hilbert-space, banach-space]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.1.1 Definition and basic properties, Exercise 2.2, Lemma 2.2 (p.40), Exercise 2.3, Exercise 2.4 (p.41)"
    checked: original
    note: "Exercise 2.2 는 내적공간의 극화 항등식, Lemma 2.2 는 내적의 노름이 평행사변형 법칙을 만족한다는 것이다. Exercise 2.3 은 평행사변형 법칙을 만족하는 노름이 극화 항등식으로 정한 내적에서 온다는 것을 보이라는 문제이고 풀이는 없다. (1)과 (2)가 이에 해당한다. 출처의 내적은 둘째 자리에 대하여 선형이라 극화 항등식의 허수부의 부호가 이 항목과 다르다. Exercise 2.4 는 두 점 위의 ℓ^∞ 와 ℓ¹ 이 내적에서 오지 않는다는 것을 평행사변형 법칙으로 보이라는 문제이고, 반례 '평면의 최댓값 노름'이 앞의 것과 같다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §1. Inner product in Rⁿ and Cⁿ. Inner product spaces., Lemma 1.9, Lemma 1.10, 1.5소절 Norm. Normed spaces., Theorem 1.11 (pp.122–124), Exercise 1.7 (p.125)"
    checked: original
    note: "Theorem 1.11 이 (1)의 진술이다. 출처는 내적이 극화 항등식으로 정해질 수밖에 없다고 적고(이 항목의 (2)), 역방향의 증명은 'a bit too involved' 라며 싣지 않는다. 1.5소절은 p ≠ 2 일 때 Rⁿ, Cⁿ 의 노름 ‖·‖_p 가 어떤 내적에서도 오지 않는다고 적고 평행사변형 법칙이 깨지는 벡터를 찾는 것을 독자에게 맡긴다. 반례 '평면의 최댓값 노름'이 p = ∞ 이고 n = 2 인 경우이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/OfNorm.lean:89–231 (add_left :145, rat_prop :160, real_prop :167, innerProp :190, InnerProductSpace.ofNorm :205, nonempty_innerProductSpace :222)"
    checked: original
    note: "평행사변형 법칙을 만족하는 노름공간에 극화 항등식으로 내적을 주는 형식 증명이다. 덧셈을 지키는 것, 정수배와 유리수배, 연속으로 넘기는 실수배의 순서가 이 항목의 증명의 순서와 같다. 덧셈을 지키는 것을 보이는 계산은 이 항목이 따로 했다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 노름공간, 내적이 정하는 노름은 [[normed-space|노름공간]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간이고 그 노름은 $\lVert \cdot \rVert_X$이다. 노름 $\lVert \cdot \rVert_X$가 **내적에서 온다**는 것은 벡터공간 $X$ 위의 내적 $\langle \cdot, \cdot \rangle$이 있어 모든 $x \in X$에서 $\langle x, x \rangle = \lVert x \rVert_X^2$이라는 뜻이다.

$X$의 부분집합 $D$에서 **평행사변형 법칙**(parallelogram law)이 성립한다는 것은 모든 $x, y \in D$에서
$$
\begin{aligned}
&\lVert x + y \rVert_X^2 + \lVert x - y \rVert_X^2 \\
&\quad = 2\lVert x \rVert_X^2 + 2\lVert y \rVert_X^2
\end{aligned}
$$
이라는 뜻이다.

1. (요르단–폰 노이만 정리) 노름 $\lVert \cdot \rVert_X$가 내적에서 오는 것은 정확히 $X$에서 평행사변형 법칙이 성립할 때이다.
2. (내적은 하나이다) 노름 $\lVert \cdot \rVert_X$가 내적에서 오면 그 내적은 하나뿐이고 극화 항등식으로 정해진다. 곧 $x, y \in X$에 대하여
   $$
   \begin{aligned}
   &p(x, y) \\
   &\quad = \tfrac{1}{4}\bigl(\lVert x + y \rVert_X^2 - \lVert x - y \rVert_X^2\bigr)
   \end{aligned}
   $$
   으로 두면, $\mathbb{K} = \mathbb{R}$일 때 $\langle x, y \rangle = p(x, y)$이고 $\mathbb{K} = \mathbb{C}$일 때 $\langle x, y \rangle = p(x, y) + i\, p(x, iy)$이다.
3. (조밀한 부분집합에서 확인하기) $D$가 $X$에서 조밀하고 $D$에서 평행사변형 법칙이 성립하면 $X$에서 평행사변형 법칙이 성립한다.
4. (힐베르트 공간) $X$가 바나흐 공간이고 $X$에서 평행사변형 법칙이 성립하면, (2)의 내적을 준 $X$는 [[hilbert-space|힐베르트 공간]]이고 그 내적이 정하는 노름은 $\lVert \cdot \rVert_X$이다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces, and the norm determined by an inner product are as in the entry on normed spaces. $X$ is a normed space over $\mathbb{K}$ with norm $\lVert \cdot \rVert_X$. We say that the norm $\lVert \cdot \rVert_X$ **comes from an inner product** if there is an inner product $\langle \cdot, \cdot \rangle$ on the vector space $X$ with $\langle x, x \rangle = \lVert x \rVert_X^2$ for all $x \in X$.

We say that the **parallelogram law** holds on a subset $D$ of $X$ if for all $x, y \in D$
$$
\begin{aligned}
&\lVert x + y \rVert_X^2 + \lVert x - y \rVert_X^2 \\
&\quad = 2\lVert x \rVert_X^2 + 2\lVert y \rVert_X^2.
\end{aligned}
$$

1. (Jordan–von Neumann theorem) The norm $\lVert \cdot \rVert_X$ comes from an inner product exactly when the parallelogram law holds on $X$.
2. (The inner product is unique) If the norm $\lVert \cdot \rVert_X$ comes from an inner product, then there is only one such inner product, and it is given by the polarization identity. That is, if for $x, y \in X$ we put
   $$
   \begin{aligned}
   &p(x, y) \\
   &\quad = \tfrac{1}{4}\bigl(\lVert x + y \rVert_X^2 - \lVert x - y \rVert_X^2\bigr),
   \end{aligned}
   $$
   then $\langle x, y \rangle = p(x, y)$ when $\mathbb{K} = \mathbb{R}$, and $\langle x, y \rangle = p(x, y) + i\, p(x, iy)$ when $\mathbb{K} = \mathbb{C}$.
3. (Checking on a dense subset) If $D$ is dense in $X$ and the parallelogram law holds on $D$, then it holds on $X$.
4. (Hilbert spaces) If $X$ is a Banach space and the parallelogram law holds on $X$, then $X$ with the inner product of (2) is a Hilbert space, and the norm determined by that inner product is $\lVert \cdot \rVert_X$.
:::

## 직관

노름은 길이만 알려 주고 내적은 각도까지 알려 줍니다. 그런데 내적에서 온 노름이라면 길이만 재어도 각도를 되찾을 수 있습니다. 두 벡터가 만드는 평행사변형의 두 대각선의 길이를 비교하면 됩니다. 대각선 $x + y$가 $x - y$보다 길수록 두 벡터는 같은 쪽을 향합니다. 극화 항등식이 그 비교입니다.

그러니 아무 노름이나 가져와 대각선을 비교해 내적의 후보를 만들 수는 있습니다. 문제는 그 후보가 정말로 덧셈과 스칼라배를 지키느냐입니다. 정리는 평행사변형 법칙 하나만 확인하면 나머지가 모두 따라온다고 말합니다. 평행사변형 법칙은 두 벡터에 관한 등식일 뿐인데, 세 벡터 $x$, $x'$, $y$가 나오는 $\langle x + x', y \rangle = \langle x, y \rangle + \langle x', y \rangle$이 거기서 나온다는 것이 이 정리의 알맹이입니다.

(3)은 뒤에 큰 공간을 만들 때 쓰입니다. 조밀한 부분집합에서만 법칙을 알아도 전체에서 내적을 얻습니다.

## 증명

:::idea
극화 항등식으로 후보 $p$를 정하고, 평행사변형 법칙을 두 번 써서 $p$가 첫째 자리의 덧셈을 지킨다는 것을 보인다. 덧셈을 지키면 유리수배를 지키고, 노름의 연속성으로 실수배까지 지킨다. 복소수일 때는 $i$배가 노름을 바꾸지 않는다는 것을 더해 쓴다.
:::

:::hint
$x + y$와 $x'$에, 그리고 $x - y$와 $x'$에 평행사변형 법칙을 쓰고 두 등식을 빼어 보라. $p(x + x', y) + p(x - x', y)$는 무엇이 되는가?
:::

:::hint
앞에서 얻은 등식에 $x' = x$를 넣으면 $p(2x, y)$를 안다. 이제 임의의 $u$, $v$를 $x + x' = u$, $x - x' = v$로 나타내어 보라.
:::

:::hint
$t$가 실수이고 $r$이 $t$에 가까운 유리수이면 $p(rx, y) = r\, p(x, y)$이다. $\lVert tx \pm y \rVert_X^2$과 $\lVert rx \pm y \rVert_X^2$의 차이를 $|t - r|$로 어림하라.
:::

:::proof
이 증명에서 $\lVert \cdot \rVert_X$를 $N(\cdot)$으로 줄여 쓴다. 곧 $x \in X$이면 $N(x) = \lVert x \rVert_X$이다.

**(2)와 (1)의 필요성.** $\langle \cdot, \cdot \rangle$이 $X$ 위의 내적이고 모든 $x$에서 $\langle x, x \rangle = N(x)^2$이면 이 내적이 정하는 노름은 $N$이다. 따라서 평행사변형 법칙과 (2)의 식은 $\mathbb{K} = \mathbb{R}$이면 [[norm-in-inner-product-space|내적공간의 노름]]의 (7)과 (6), $\mathbb{K} = \mathbb{C}$이면 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (7)과 (6)이다. (2)의 식의 오른쪽은 노름만으로 정해지므로 내적은 하나뿐이다.

**(1)의 충분성.** $X$에서 평행사변형 법칙이 성립한다고 하자. $p : X \times X \to \mathbb{R}$를 (2)의 식으로 정한다. 다음은 정의에서 바로 나온다.
$$
\begin{aligned}
p(x, x) &= \tfrac{1}{4} N(2x)^2 = N(x)^2, \\
p(x, y) &= p(y, x), \\
p(-x, y) &= -p(x, y), \\
p(0_X, y) &= 0
\end{aligned}
$$
둘째와 셋째에는 $N(-z) = N(z)$를 썼다.

*덧셈.* $x, x', y \in X$라 하자. $x + y$와 $x'$, $x - y$와 $x'$에 평행사변형 법칙을 쓰면
$$
\begin{aligned}
&N(x + x' + y)^2 + N(x - x' + y)^2 \\
&\quad = 2N(x + y)^2 + 2N(x')^2, \\
&N(x + x' - y)^2 + N(x - x' - y)^2 \\
&\quad = 2N(x - y)^2 + 2N(x')^2
\end{aligned}
$$
이다. 첫째에서 둘째를 빼고 $4$로 나누면
$$
\begin{aligned}
&p(x + x', y) + p(x - x', y) \\
&\quad = 2p(x, y)
\end{aligned}
$$
이다. $x' = x$로 두면 $p(0_X, y) = 0$이므로 $p(2x, y) = 2p(x, y)$이다. 이제 $u, v \in X$에 대하여 $x = \frac{1}{2}(u + v)$, $x' = \frac{1}{2}(u - v)$로 두면 $x + x' = u$, $x - x' = v$이고
$$
\begin{aligned}
&p(u, y) + p(v, y) \\
&\quad = 2p(x, y) = p(2x, y) \\
&\quad = p(u + v, y)
\end{aligned}
$$
이다.

*실수배.* 덧셈을 지키므로 [[mathematical-induction|수학적 귀납법]]으로 모든 자연수 $n$에서 $p(nx, y) = n\, p(x, y)$이고, $p(-x, y) = -p(x, y)$, $p(0_X, y) = 0$이므로 이것은 모든 정수 $n$에서 성립한다. $r$이 유리수이면 $r = m/n$인 정수 $m$과 자연수 $n$이 있고
$$
\begin{aligned}
n\, p(rx, y) &= p(mx, y) \\
&= m\, p(x, y)
\end{aligned}
$$
이므로 $p(rx, y) = r\, p(x, y)$이다.

$t$를 실수라 하고 $r$을 $|t - r| < 1$인 유리수라 하자. 실수 $a, b \ge 0$에서 $|a^2 - b^2| = |a - b|(a + b)$이다. 이것을 $a = N(tx \pm y)$, $b = N(rx \pm y)$에 쓴다. 역삼각부등식([[normed-space|노름공간]]의 (1)의 (ii))에 의해 $|a - b| \le N\bigl((t - r)x\bigr) = |t - r| N(x)$이고, $|r| \le |t| + 1$이므로 $a + b \le K$이다. 여기서 $K = 2(|t| + 1)N(x) + 2N(y)$이다. 두 부호의 경우를 합하면
$$
\begin{aligned}
&|p(tx, y) - p(rx, y)| \\
&\quad \le \tfrac{1}{2} |t - r|\, N(x)\, K
\end{aligned}
$$
이다. 따라서 $M = \frac{1}{2} N(x) K + |p(x, y)|$로 두면
$$
\begin{aligned}
&|p(tx, y) - t\, p(x, y)| \\
&\quad \le |p(tx, y) - p(rx, y)| \\
&\qquad + |r - t|\, |p(x, y)| \\
&\quad \le |t - r|\, M
\end{aligned}
$$
이다. $M$은 $r$과 무관하고, [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $|t - r|$이 얼마든지 작은 유리수 $r$이 있다. 왼쪽은 $r$과 무관한 $0$ 이상인 실수이므로 $0$이다. 곧 $p(tx, y) = t\, p(x, y)$이다.

*$\mathbb{K} = \mathbb{R}$인 경우.* $p$는 대칭이고 첫째 자리에 대하여 선형이며, $p(x, x) = N(x)^2$은 $0$ 이상이고 $0$이면 $x = 0_X$이다. 그러므로 $p$는 $X$ 위의 내적이고 노름 $N$은 이 내적에서 온다.

*$\mathbb{K} = \mathbb{C}$인 경우.* 지금까지의 $p$의 성질은 스칼라를 실수로 읽어 그대로 성립한다. $N(iz) = |i| N(z) = N(z)$이므로 $ix \pm iy = i(x \pm y)$에서 $p(ix, iy) = p(x, y)$이다. 여기서 $x$를 $ix$로 바꾸면 $p(-x, iy) = p(ix, y)$이므로
$$
p(ix, y) = -p(x, iy)
$$
이다. $q(x, y) = p(x, y) + i\, p(x, iy)$로 정한다.

$q$는 첫째 자리의 덧셈과 실수배를 지킨다. 또
$$
\begin{aligned}
q(ix, y) &= p(ix, y) + i\, p(ix, iy) \\
&= -p(x, iy) + i\, p(x, y) \\
&= i\, q(x, y)
\end{aligned}
$$
이다. 복소수는 $s + ti$($s$, $t$는 실수) 꼴이므로 $q$는 첫째 자리에 대하여 선형이다. 켤레대칭은
$$
\begin{aligned}
q(y, x) &= p(y, x) + i\, p(y, ix) \\
&= p(x, y) + i\, p(ix, y) \\
&= p(x, y) - i\, p(x, iy) \\
&= \overline{q(x, y)}
\end{aligned}
$$
에서 나온다. 끝으로 $p(ix, x) = -p(x, ix) = -p(ix, x)$이므로 $p(x, ix) = 0$이고 $q(x, x) = N(x)^2$이다. 이 수는 $0$ 이상인 실수이고 $0$이면 $x = 0_X$이다. 그러므로 $q$는 $X$ 위의 내적이고 노름 $N$은 이 내적에서 온다.

**(3).** $x, y \in X$이고 $\varepsilon$이 $0 < \varepsilon \le 1$인 실수라 하자. $D$가 조밀하므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $N(x - a) < \varepsilon$, $N(y - b) < \varepsilon$인 $a, b \in D$가 있다. $R = N(x) + N(y) + 1$로 두면 $x$, $y$, $x \pm y$의 노름은 $R$ 이하이고 $a$, $b$, $a \pm b$의 노름은 $R + 1$ 이하이다. $x + y$와 $a + b$, $x - y$와 $a - b$의 거리는 $2\varepsilon$보다 작다. 앞에서처럼 $|N(z)^2 - N(w)^2| \le N(z - w)\bigl(N(z) + N(w)\bigr)$이므로, 네 제곱 $N(x + y)^2$, $N(x - y)^2$, $N(x)^2$, $N(y)^2$은 $a$, $b$에서의 값과 각각 $2\varepsilon(2R + 1)$ 이하만큼 다르다. $a$, $b$에서는 평행사변형 법칙이 성립하므로
$$
\begin{aligned}
&\bigl| N(x + y)^2 + N(x - y)^2 \\
&\qquad - 2N(x)^2 - 2N(y)^2 \bigr| \\
&\quad \le 12\varepsilon(2R + 1)
\end{aligned}
$$
이다. $R$은 $\varepsilon$과 무관하고 $\varepsilon$은 $1$ 이하인 임의의 양수이므로 왼쪽은 $0$이다.

**(4).** (1)과 (2)에 의해 (2)의 식은 $\langle x, x \rangle = \lVert x \rVert_X^2$인 내적을 준다. 이 내적이 정하는 노름은 $\lVert \cdot \rVert_X$이고 이 노름으로 $X$는 [[banach-space|바나흐 공간]]이므로 $X$는 힐베르트 공간이다.
:::

## 예시와 반례

:::example[가중치를 준 평면의 노름에서 내적 되찾기]
$\mathbb{R}^2$에서 $\lVert x \rVert_X = \sqrt{2x_1^2 + 2x_1x_2 + 3x_2^2}$으로 둡시다. $2x_1^2 + 2x_1x_2 + 3x_2^2 = x_1^2 + (x_1 + x_2)^2 + 2x_2^2$이므로 이것은 $\mathbb{R}^3$의 벡터 $(x_1, x_1 + x_2, \sqrt{2}\, x_2)$의 길이이고, 따라서 노름입니다. 길이를 옮겨 온 것이므로 평행사변형 법칙도 성립합니다. (2)의 식으로 계산하면
$$
\begin{aligned}
p(x, y) = {}&2x_1y_1 + x_1y_2 \\
&+ x_2y_1 + 3x_2y_2
\end{aligned}
$$
입니다. 예를 들어 $p\bigl((1, 0), (0, 1)\bigr) = \frac{1}{4}(7 - 3) = 1$이고, 이 노름으로 잰 두 좌표축은 직교하지 않습니다.
:::

:::counterexample[평면의 최댓값 노름]
$\mathbb{R}^2$에 $\lVert x \rVert_\infty = \max\{|x_1|, |x_2|\}$를 줍시다. $x = (1, 0)$, $y = (0, 1)$이면 $\lVert x \pm y \rVert_\infty = 1$이므로 평행사변형 법칙의 왼쪽은 $2$이고 오른쪽은 $4$입니다. (1)에 의해 이 노름은 내적에서 오지 않습니다. 극화 항등식으로 후보 $p$를 만들어 볼 수는 있지만 덧셈을 지키지 않습니다. $u = (1, 1)$, $v = (1, -1)$, $y = (1, 0)$이면
$$
\begin{aligned}
p(u, y) &= \tfrac{1}{4}(4 - 1) = \tfrac{3}{4}, \\
p(v, y) &= \tfrac{1}{4}(4 - 1) = \tfrac{3}{4}, \\
p(u + v, y) &= \tfrac{1}{4}(9 - 1) = 2
\end{aligned}
$$
입니다.
:::

## 확인 질문

:::check[평행사변형 법칙의 등호를 $\le$로 바꾼 부등식이 노름공간 $X$의 모든 $x$, $y$에서 성립하면 노름은 내적에서 오는가?]
그렇습니다. $x$, $y$ 자리에 $x + y$, $x - y$를 넣으면
$$
\begin{aligned}
&4\lVert x \rVert_X^2 + 4\lVert y \rVert_X^2 \\
&\quad \le 2\lVert x + y \rVert_X^2 + 2\lVert x - y \rVert_X^2
\end{aligned}
$$
입니다. 이것은 처음 부등식의 반대 방향이므로 등호가 성립하고, (1)을 쓸 수 있습니다. $\ge$로 바꾼 부등식에서도 같은 논법이 됩니다.
:::

:::check[$X$가 $\mathbb{C}$ 위의 노름공간이고, 스칼라를 실수로 읽은 실노름공간 $X$의 노름이 실내적에서 온다면, 원래의 노름은 복소 내적에서 오는가?]
그렇습니다. 평행사변형 법칙은 스칼라배를 쓰지 않는 등식이므로 실수로 읽든 복소수로 읽든 같은 조건입니다. (1)을 $\mathbb{K} = \mathbb{R}$로 한 번, $\mathbb{K} = \mathbb{C}$로 한 번 쓰면 됩니다. 실내적은 복소 내적의 실수부 $p$이고, 허수부는 $p(x, iy)$로 되찾습니다.
:::
