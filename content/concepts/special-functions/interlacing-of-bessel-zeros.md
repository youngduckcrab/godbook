---
title: 베셀 함수의 영점의 엇갈림
title_en: Interlacing of Zeros of Bessel Functions
aliases: [베셀 함수의 영점의 교차, "interlacing of Bessel zeros", "interlacing property"]
kind: theorem
field: special-functions
msc: ["33C10"]
level: undergrad
summary: "차수가 1 만큼 다른 두 베셀 함수의 양의 영점이 번갈아 나온다는 것을 롤의 정리로 증명한다. 차수가 −1 보다 크면 ν 차의 n 번째 영점, ν + 1 차의 n 번째 영점, ν 차의 n + 1 번째 영점의 순서로 놓인다. 영점에서의 도함수의 값과 부호도 얻는다."
requires: [bessel-function, zeros-of-bessel-functions, sturm-comparison-theorem, bessel-recurrence-relations, rolle-theorem, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: hill-bessel-zeros
    loc: "1절 Introduction (p.1); 2절 Characterisation of zeros, Lemma 1 (p.2), Theorem 5 (pp.4–5)"
    checked: original
    note: "차수가 −1 보다 클 때의 (2)를 서론에 적고, 점화식과 곡선의 교점으로 증명한다. 출처의 증명은 투란 부등식을 쓴다. 이 항목의 증명은 롤의 정리를 쓰며 출처의 것과 다르다. Theorem 5 는 차수의 차가 4 이하인 함수들의 영점을 늘어놓고, 영점의 크기에 따라 순서가 달라지는 경우를 가른다. (4)와 그 오른쪽 부등식에 관한 반례가 이것과 겹친다."
  - ref: teschl-ode-dynamical-systems
    loc: "Problem 4.11 의 (i) (p.127)"
    checked: original
    note: "롤의 정리에 넣는 두 미분 공식이다."
  - ref: langowski-nowak-bessel-zeros
    loc: "Theorem 3.2 의 증명 (p.5), Proposition 5.1 (p.8)"
    checked: original
    note: "차수가 1 만큼 다른 두 함수의 양의 영점이 엇갈리고 겹치지 않는다는 것을 다른 책을 가리키며 쓴다. (1)의 (i)과 (2)의 첫 부등식에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$는 [[bessel-function|베셀 함수]], 양의 영점과 $j_{\nu,n}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]], 이웃한 영점은 [[sturm-comparison-theorem|스투름 비교 정리]]의 것이다. $\nu$는 실수이고 $n$은 자연수이다.

1. (**엇갈림**)
   - (i) $\operatorname{J}_\nu$와 $\operatorname{J}_{\nu+1}$은 공통인 양의 영점을 갖지 않는다.
   - (ii) $\alpha < \beta$가 $\operatorname{J}_\nu$의 이웃한 양의 영점이면 $\operatorname{J}_{\nu+1}$은 $(\alpha, \beta)$에 영점을 정확히 하나 갖는다.
   - (iii) $\alpha < \beta$가 $\operatorname{J}_{\nu+1}$의 이웃한 양의 영점이면 $\operatorname{J}_\nu$는 $(\alpha, \beta)$에 영점을 정확히 하나 갖는다.
2. (**번호까지 맞춘 꼴**) $\nu > -1$이면 모든 $n$에서
   $$
   j_{\nu,n} < j_{\nu+1,n} < j_{\nu,n+1}
   $$
   이다.
3. (영점에서의 도함수) 모든 $n$에서
   $$
   \operatorname{J}_\nu'(j_{\nu,n}) = -\operatorname{J}_{\nu+1}(j_{\nu,n})
   $$
   이고 이 값은 $0$이 아니다. $\nu > -1$이면 $(-1)^{n-1}\operatorname{J}_{\nu+1}(j_{\nu,n}) > 0$이다.
4. (차수가 정수만큼 다를 때) $\nu > -1$이고 $m$이 자연수이면 모든 $n$에서
   $$
   j_{\nu,n} < j_{\nu+m,n} < j_{\nu,n+m}
   $$
   이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu : (0, \infty) \to \mathbb{R}$, positive zeros with the notation $j_{\nu,n}$, and consecutive zeros are those of their entries. Here $\nu$ is a real number and $n$ is a natural number.

1. (**Interlacing**)
   - (i) $\operatorname{J}_\nu$ and $\operatorname{J}_{\nu+1}$ have no positive zero in common.
   - (ii) If $\alpha < \beta$ are consecutive positive zeros of $\operatorname{J}_\nu$, then $\operatorname{J}_{\nu+1}$ has exactly one zero in $(\alpha, \beta)$.
   - (iii) If $\alpha < \beta$ are consecutive positive zeros of $\operatorname{J}_{\nu+1}$, then $\operatorname{J}_\nu$ has exactly one zero in $(\alpha, \beta)$.
2. (**With matching numbers**) If $\nu > -1$, then for every $n$
   $$
   j_{\nu,n} < j_{\nu+1,n} < j_{\nu,n+1} .
   $$
3. (Derivative at a zero) For every $n$
   $$
   \operatorname{J}_\nu'(j_{\nu,n}) = -\operatorname{J}_{\nu+1}(j_{\nu,n}) ,
   $$
   and this value is not $0$. If $\nu > -1$, then $(-1)^{n-1}\operatorname{J}_{\nu+1}(j_{\nu,n}) > 0$.
4. (Orders differing by an integer) If $\nu > -1$ and $m$ is a natural number, then for every $n$
   $$
   j_{\nu,n} < j_{\nu+m,n} < j_{\nu,n+m} .
   $$
:::

## 직관

사인과 코사인의 영점이 번갈아 나오는 것은 한쪽이 다른 쪽의 도함수이기 때문입니다. $\sin$이 두 번 $0$이 되면 그 사이 어딘가에서 기울기가 $0$이고, 거기가 $\cos$의 영점입니다. 거꾸로도 같습니다.

베셀 함수에서는 $\operatorname{J}_\nu$의 도함수가 바로 $\operatorname{J}_{\nu+1}$은 아니지만, 거듭제곱을 곱하면 그렇게 됩니다. $x^{-\nu}\operatorname{J}_\nu(x)$를 미분하면 $-x^{-\nu}\operatorname{J}_{\nu+1}(x)$이고, $x^{\nu+1}\operatorname{J}_{\nu+1}(x)$를 미분하면 $x^{\nu+1}\operatorname{J}_\nu(x)$입니다. 양수에서 $0$이 아닌 거듭제곱은 영점을 바꾸지 않으므로 사인과 코사인의 논법이 그대로 통합니다.

(2)에서는 첫 영점이 어느 쪽 것인지가 더 필요합니다. $\nu > -1$이면 $x^{\nu+1}\operatorname{J}_{\nu+1}(x)$가 $x = 0$에서도 $0$인 셈이라, $0$을 영점처럼 써서 $\operatorname{J}_{\nu+1}$의 첫 영점 앞에 $\operatorname{J}_\nu$의 영점이 있다는 것을 얻습니다.

## 증명

:::idea
두 미분 공식에 롤의 정리를 쓰면 이웃한 영점 사이에 상대의 영점이 적어도 하나 있다. 둘 이상이면 거꾸로 방향의 롤의 정리와 어긋난다.
:::

:::hint
공통 영점이 있으면 점화식 $\operatorname{J}_\nu'(x) = \frac{\nu}{x}\operatorname{J}_\nu(x) - \operatorname{J}_{\nu+1}(x)$에서 도함수도 $0$이다. 그런 영점이 있을 수 있는가?
:::

:::hint
(2)에서는 $(0, j_{\nu+1,1})$에 $\operatorname{J}_\nu$의 영점이 있다는 것부터 보이자.
:::

:::proof
$x > 0$에서 $p(x) = x^{-\nu}\operatorname{J}_\nu(x)$, $q(x) = x^{\nu+1}\operatorname{J}_{\nu+1}(x)$로 두자. $p$의 영점은 $\operatorname{J}_\nu$의, $q$의 영점은 $\operatorname{J}_{\nu+1}$의 양의 영점과 같다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (1)에 의해
$$
\begin{aligned}
p'(x) &= -x^{-\nu}\operatorname{J}_{\nu+1}(x), \\
q'(x) &= x^{\nu+1}\operatorname{J}_\nu(x)
\end{aligned}
$$
이다.

**3의 등식과 1의 (i).** 그 항목의 (2)에 의해 $\operatorname{J}_\nu'(x) = \frac{\nu}{x}\operatorname{J}_\nu(x) - \operatorname{J}_{\nu+1}(x)$이므로 $\operatorname{J}_\nu(x) = 0$이면 $\operatorname{J}_\nu'(x) = -\operatorname{J}_{\nu+1}(x)$이다. 베셀 함수의 영점의 (1)의 (i)에 의해 이것은 $0$이 아니다. 따라서 (i)이 성립하고 (3)의 등식이 성립한다. $\nu > -1$이면 그 항목의 (2)의 (iii)에 의해 $(-1)^n\operatorname{J}_\nu'(j_{\nu,n}) > 0$이므로 (3)의 부호도 얻는다.

**1의 (ii)와 (iii).** $\alpha < \beta$가 $\operatorname{J}_\nu$의 양의 영점이면 $p(\alpha) = p(\beta) = 0$이므로 [[rolle-theorem|롤의 정리]]에 의해 $p'$은, 따라서 $\operatorname{J}_{\nu+1}$은 $(\alpha, \beta)$에 영점을 갖는다. 마찬가지로 $\alpha < \beta$가 $\operatorname{J}_{\nu+1}$의 양의 영점이면 $q$에 롤의 정리를 써서 $\operatorname{J}_\nu$가 $(\alpha, \beta)$에 영점을 갖는다.

$\alpha < \beta$가 $\operatorname{J}_\nu$의 이웃한 영점이고 $\operatorname{J}_{\nu+1}$이 $(\alpha, \beta)$에 두 영점 $\gamma < \delta$를 갖는다면, 방금 보인 것에 의해 $\operatorname{J}_\nu$가 $(\gamma, \delta) \subseteq (\alpha, \beta)$에 영점을 가지므로 어긋난다. (iii)에서도 두 함수의 자리를 바꾸어 같다.

**2의 증명.** $\nu > -1$이라 하자. $q(x) = x^{2\nu+2}\cdot x^{-\nu-1}\operatorname{J}_{\nu+1}(x)$이고, 베셀 함수의 (4)의 (i)에 의해 둘째 인수는 $0^+$에서 어떤 실수로 수렴한다. $2\nu + 2 > 0$이므로 $q$는 $0^+$에서 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)). $q(0) = 0$으로 두면 $q$는 $[0, j_{\nu+1,1}]$에서 연속이고 $(0, j_{\nu+1,1})$에서 미분가능하며 두 끝에서 $0$이다. 롤의 정리에 의해 $\operatorname{J}_\nu$는 $(0, j_{\nu+1,1})$에 영점을 갖고, 따라서 $j_{\nu,1} < j_{\nu+1,1}$이다.

그러므로 $\operatorname{J}_{\nu+1}$의 양의 영점은 모두 $j_{\nu,1}$보다 크다. 영점 $j_{\nu,n}$들은 $\infty$로 발산하고 $\operatorname{J}_{\nu+1}$의 영점이 아니므로, $\operatorname{J}_{\nu+1}$의 양의 영점은 저마다 구간 $(j_{\nu,n}, j_{\nu,n+1})$ 가운데 하나에 들고, (1)의 (ii)에 의해 구간마다 정확히 하나이다. 작은 것부터 세면 $n$번째 구간에 든 것이 $j_{\nu+1,n}$이다.

**4의 증명.** $m$에 대한 귀납법을 쓴다. $m = 1$이면 (2)이다. $m$에서 성립하면, $\nu + m > -1$이므로 (2)를 차수 $\nu + m$에 써서
$$
\begin{aligned}
j_{\nu,n} &< j_{\nu+m,n} < j_{\nu+m+1,n} \\
&< j_{\nu+m,n+1} < j_{\nu,n+1+m}
\end{aligned}
$$
을 얻는다. 마지막 부등식은 귀납 가정을 $n + 1$에 쓴 것이다.
:::

## 예시와 반례

:::example[$x = \tan x$의 해]
$\nu = \frac{1}{2}$로 두면 $\operatorname{J}_{1/2}$의 영점은 $n\pi$이고, $\operatorname{J}_{3/2}(x) = \sqrt{\frac{2}{\pi x}}\bigl(\frac{\sin x}{x} - \cos x\bigr)$의 양의 영점은 $x = \tan x$의 양의 해입니다($\cos x = 0$인 점에서는 $\sin x \ne 0$이므로 영점이 아닙니다). (2)는 이 방정식의 $n$번째 양의 해가 $n\pi$와 $(n + 1)\pi$ 사이에 있다는 말입니다. 첫째 해는 $4.4934$쯤입니다.
:::

:::example[정수 차수의 처음 영점들]
(2)를 $\nu = 0$과 $\nu = 1$에 쓰면
$$
\begin{aligned}
j_{0,1} &< j_{1,1} < j_{0,2} < j_{1,2}, \\
j_{1,1} &< j_{2,1} < j_{1,2}
\end{aligned}
$$
입니다. $j_{2,1}$과 $j_{0,2}$의 순서는 이 줄들만으로는 정해지지 않습니다. 베셀 함수의 영점의 (4)에서 $j_{2,1} < 5.14 < 5.51 < j_{0,2}$입니다.
:::

:::counterexample[$\nu = -1$에서의 (2)]
(2)에서 $\nu > -1$을 $\nu = -1$로 바꾸면 거짓입니다. $\operatorname{J}_{-1} = -\operatorname{J}_1$이므로 $j_{-1,1} = j_{1,1} > 3.83$이고 $j_{0,1} < 2.41$이라 $j_{-1,1} < j_{0,1}$이 아닙니다. (1)은 $\nu = -1$에서도 성립합니다. 엇갈리기는 하지만 먼저 나오는 쪽이 바뀐 것입니다.
:::

:::counterexample[(4)의 오른쪽 부등식을 세게 만들기]
$m$이 무엇이든 $j_{\nu+m,n} < j_{\nu,n+1}$일 것 같지만 그렇지 않습니다. $\nu = 0$, $m = 7$, $n = 1$이면 $j_{7,1} > 2\sqrt{8} > 5.6$이고 $j_{0,2} < 5.53$입니다. 차수를 많이 올리면 첫 영점이 앞 함수의 둘째 영점을 지나갑니다.
:::

## 확인 질문

:::check[$\operatorname{J}_0$의 극값]
$x > 0$에서 $\operatorname{J}_0'(x) = 0$인 점은 어디입니까? 그 점들은 $\operatorname{J}_0$의 영점과 어떻게 놓입니까?

**답.** $\operatorname{J}_0' = -\operatorname{J}_1$이므로 그 점은 $j_{1,n}$입니다. (2)에 의해 $j_{0,n} < j_{1,n} < j_{0,n+1}$이므로, 이웃한 두 영점 사이에 도함수가 $0$인 점이 하나씩 있습니다. 첫 영점 $j_{0,1}$보다 앞에는 그런 점이 없으므로 $\operatorname{J}_0$은 $(0, j_{0,1})$에서 줄어들기만 합니다.
:::

:::check[공통 영점]
$\operatorname{J}_0$과 $\operatorname{J}_2$는 공통인 양의 영점을 가질 수 있습니까?

**답.** 없습니다. $\frac{2}{x}\operatorname{J}_1(x) = \operatorname{J}_0(x) + \operatorname{J}_2(x)$이므로 $\operatorname{J}_0(x) = \operatorname{J}_2(x) = 0$이면 $\operatorname{J}_1(x) = 0$이고, 이것은 $\nu = 0$일 때의 (1)의 (i)에 어긋납니다.
:::
