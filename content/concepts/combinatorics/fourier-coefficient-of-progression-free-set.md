---
title: 세 항 등차수열이 없는 집합의 큰 푸리에 계수
title_en: A Large Fourier Coefficient of a Progression-Free Set
aliases: [로스의 큰 계수 보조정리, 등차수열의 부재와 푸리에 편향, large Fourier coefficient lemma, non-uniformity from lack of progressions]
kind: lemma
field: combinatorics
msc: ["11B30", "11B25", "42A05"]
level: undergrad
summary: 1 부터 N 까지의 정수에서 밀도가 δ 이고 세 항 등차수열이 없는 집합은, N 이 4/δ² 이상이면 밀도를 뺀 함수의 지수합 하나의 절댓값이 δ²N/4 이상이다. 구간을 법 2N + 1 의 정수에 넣고 해의 개수를 두 가지로 센다.
requires: [three-term-progression-free-sets, counting-solutions-with-fourier-transform, fourier-transform-on-finite-abelian-group, dual-group-examples, integers-modulo-n, indicator-function, complex-exponential-function, roots-of-unity, modulus-of-complex-number, sum-over-a-finite-set, order-properties-of-reals]
proof: full
sources:
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, Lemma 4.2, p. 7"
    checked: original
    note: "세 원소의 체 위의 공간에서, 자명하지 않은 푸리에 계수가 모두 작고 집합이 충분히 크면 자명하지 않은 해가 있다는 꼴로 적는다. 이 보조정리는 그 대우를 정수의 구간에서 적은 것이고 상수는 여기서 계산한 것이다."
  - ref: zhang-roth-type-theorems
    loc: "3.1. Notations and conventions, p. 3; 4.1.1. Global 3-AP Counting, p. 7"
    checked: original
    note: "1 부터 N 까지의 정수를 법 2N + 1 의 정수에 넣어 정수의 등차수열과 법 2N + 1 의 등차수열을 맞춘다. 세 항 등차수열의 개수를 지수합의 적분으로 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
세 항 등차수열이 없는 집합은 [[three-term-progression-free-sets|세 항 등차수열이 없는 집합]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], 실수 $t$에서의 $\exp(it)$는 [[complex-exponential-function|복소 지수함수]]의 것이다. $N$이 자연수일 때 $[N] = \{1, \dots, N\}$으로 쓴다.

$N$이 자연수이고 $A \subseteq [N]$에 세 항 등차수열이 없으며 $|A| = \delta N$, $0 < \delta \le 1$이라 하자. $n \in [N]$에서
$$
f(n) = \chi_A(n) - \delta
$$
로 두면 $\sum_{n=1}^{N} f(n) = 0$이다. $N \ge \frac{4}{\delta^2}$이면, $\theta = \frac{r}{2N + 1}$ 꼴의 실수 $\theta$($r$는 정수)가 있어
$$
\Bigl| \sum_{n=1}^{N} f(n) \exp(-2\pi i n\theta) \Bigr| \ge \frac{\delta^2 N}{4}
$$
이다.
:::

:::english
For a positive integer $N$ write $[N] = \{1, \dots, N\}$. Let $A \subseteq [N]$ contain no three-term arithmetic progression, and let $|A| = \delta N$ with $0 < \delta \le 1$. For $n \in [N]$ put
$$
f(n) = \chi_A(n) - \delta,
$$
so that $\sum_{n=1}^{N} f(n) = 0$. If $N \ge \frac{4}{\delta^2}$, then there is a real number $\theta$ of the form $\frac{r}{2N + 1}$ with $r$ an integer such that
$$
\Bigl| \sum_{n=1}^{N} f(n) \exp(-2\pi i n\theta) \Bigr| \ge \frac{\delta^2 N}{4}.
$$
:::

## 직관

밀도가 $\delta$인 집합 $A$에서 $x + y = 2z$의 해를 세어 봅시다. $x$와 $y$를 $A$에서 고르고 둘의 홀짝이 같으면 가운데 수 $z$는 $[N]$ 안의 정수입니다. 그런 쌍은 적어도 $\frac{|A|^2}{2}$개입니다. $z$가 $A$에 들어 있을 가능성을 $\delta$로 어림하면 해는 $\frac{\delta|A|^2}{2} = \frac{\delta^3N^2}{2}$개쯤 있어야 합니다. 그런데 실제로는 자명한 해 $\delta N$개뿐입니다.

이 차이는 $z$의 자리에 $\chi_A$를 넣은 것과 상수 $\delta$를 넣은 것의 차이, 곧 $f$를 넣은 것입니다. $f$는 합이 $0$이라 평균적으로는 아무것도 보태지 않습니다. 그런데도 해의 개수에 큰 차이를 만들었다면 $f$가 어떤 파동과 강하게 어울려야 합니다. 해의 개수를 푸리에 계수로 누르는 부등식이 그것을 정확한 수로 바꾸어 줍니다.

파동을 쓰려면 유한군이 필요합니다. $[N]$을 법 $N$의 정수에 넣으면 끝을 돌아서 생기는 가짜 해가 있습니다. 법을 $2N + 1$로 늘리면 $x + y$와 $2z$의 차이가 법보다 작아서 가짜 해가 사라집니다.

## 증명

:::idea
$[N]$을 $\mathbb{Z}_{2N+1}$에 넣고, $x + y = 2 \cdot z$의 해에 $\chi_A(x)\,\chi_A(y)\,f(z)$를 더한 합 $T$를 본다. $T$는 직접 세면 큰 음수이고, 푸리에 변환으로 보면 $f$의 가장 큰 계수에 $|A|$를 곱한 것 이하이다.
:::

:::hint
$x, y, z \in [N]$이면 $|x + y - 2z| \le 2N - 2$이다. 법 $2N + 1$의 합동은 등식과 같은가?
:::

:::hint
$A$의 짝수가 $e$개, 홀수가 $o$개이면 $x + y$가 짝수인 $(x, y) \in A \times A$는 $e^2 + o^2$개이다.
:::

:::proof
$\sum_{n=1}^{N} f(n) = |A| - \delta N = 0$이다.

$m = 2N + 1$, $G = \mathbb{Z}_m$이라 하자. $1, \dots, N$의 [[integers-modulo-n|동치류]]는 서로 다르다. $u : [N] \to \mathbb{R}$에 대하여 $n \in [N]$이면 $\tilde{u}([n]) = u(n)$이고 그 밖의 원소에서 $0$인 함수를 $\tilde{u} \in \mathbb{C}^G$로 쓰자. $x, y, z \in [N]$이면
$$
2 - 2N \le x + y - 2z \le 2N - 2
$$
이므로, $[x] + [y] = 2 \cdot [z]$, 곧 $m \mid x + y - 2z$인 것은 $x + y = 2z$인 것과 같다. 따라서 $u, v, w : [N] \to \mathbb{R}$에 대하여
$$
T(u, v, w) = \sum_{\substack{x, y, z \in [N] \\ x + y = 2z}} u(x)\,v(y)\,w(z)
$$
는 $\tilde{u}$, $\tilde{v}$, $\tilde{w}$와 계수 $1, 1, -2$에 대한 [[counting-solutions-with-fourier-transform|푸리에 변환으로 일차방정식의 해 세기]]의 $T$이다.

**직접 세기.** $\mathbf{1}$을 $[N]$에서 값이 늘 $1$인 함수라 하자. $A$에 세 항 등차수열이 없으므로 $T(\chi_A, \chi_A, \chi_A) = |A| = \delta N$이다(세 항 등차수열이 없는 집합의 (5)). $x, y \in A$이면 $x + y = 2z$인 $z \in [N]$은 $x + y$가 짝수일 때 하나 있고($1 \le \frac{x + y}{2} \le N$이다) 홀수일 때 없다. $A$의 짝수와 홀수의 개수를 $e$, $o$라 하면
$$
\begin{aligned}
T(\chi_A, \chi_A, \mathbf{1}) &= e^2 + o^2 \\
&\ge \frac{(e + o)^2}{2} = \frac{\delta^2N^2}{2}
\end{aligned}
$$
이다. $f = \chi_A - \delta\mathbf{1}$이고 $T$는 셋째 자리에 관하여 선형이므로
$$
\begin{aligned}
T(\chi_A, \chi_A, f) &\le \delta N - \frac{\delta^3N^2}{2} \\
&\le -\frac{\delta^3N^2}{4}
\end{aligned}
$$
이다. 마지막 부등호는 $N \ge \frac{4}{\delta^2}$에서 $\delta N \le \frac{\delta^3N^2}{4}$이기 때문이다.

**푸리에 변환으로 누르기.** $\widehat{G}$는 유한집합이므로 $|\widehat{\tilde{f}}(\lambda)|$ 가운데 가장 큰 값 $K$가 있다. 푸리에 변환으로 일차방정식의 해 세기의 (4)의 마지막 문장에 의해
$$
\begin{aligned}
|T(\chi_A, \chi_A, f)| &\le K\sqrt{|A|}\sqrt{|A|} \\
&= K\,\delta N
\end{aligned}
$$
이다. 두 어림에서 $K\,\delta N \ge \frac{\delta^3N^2}{4}$이고, $\delta N > 0$으로 나누면 $K \ge \frac{\delta^2N}{4}$이다.

$G$의 지표는 $\lambda_r$($0 \le r \le m - 1$)이므로([[dual-group-examples|지표군의 예]]의 (1)의 (i)) $K = |\widehat{\tilde{f}}(\lambda_r)|$인 $r$가 있다. $\theta = \frac{r}{m}$로 두면 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (6)과 [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해
$$
\begin{aligned}
\widehat{\tilde{f}}(\lambda_r) &= \sum_{n=0}^{m-1} \tilde{f}([n])\,\omega_m^{-rn} \\
&= \sum_{n=1}^{N} f(n) \exp(-2\pi i n\theta)
\end{aligned}
$$
이다. $n = 0$과 $N < n \le 2N$에서는 $\tilde{f}([n]) = 0$이기 때문이다. 이 $\theta$가 구하는 것이다.
:::

## 예시와 반례

:::example[홀수의 집합]
$N$이 짝수이고 $A$가 $[N]$의 홀수 전체이면 $\delta = \frac12$이고 $f(n)$은 $n$이 홀수일 때 $\frac12$, 짝수일 때 $-\frac12$입니다. $\theta = \frac12$이면 $\exp(-2\pi i n\theta) = (-1)^n$이므로 지수합의 절댓값은 $\frac N2$입니다. $A$는 홀수 쪽으로 완전히 치우쳐 있고, $\theta = \frac12$인 파동이 그것을 잡아냅니다. 이 $A$에는 세 항 등차수열이 많으므로, 큰 계수가 있다고 해서 등차수열이 없는 것은 아닙니다.
:::

:::counterexample[N 이 작을 때]
$N \ge \frac{4}{\delta^2}$이라는 조건은 뺄 수 없습니다. $N = 1$, $A = \{1\}$이면 $\delta = 1$이고 $f(1) = 0$이므로 지수합은 모든 $\theta$에서 $0$인데 $\frac{\delta^2N}{4} = \frac14$입니다. $N = 2$, $A = \{1, 2\}$에서도 똑같습니다. 이런 작은 경우에는 자명한 해 $\delta N$개가 예상되는 해의 개수를 이미 채웁니다.
:::

:::example[조건이 저절로 막는 경우]
$\delta = 1$이면 $A = [N]$이고, 조건 $N \ge 4$에서는 $1, 2, 3 \in A$이므로 $A$에 세 항 등차수열이 있습니다. 그래서 보조정리의 가정을 만족하는 집합이 없습니다. 원소가 많은 쪽 끝에서는 이렇게 가정과 조건이 서로 부딪칩니다.
:::

## 확인 질문

:::check[얻은 $\theta$가 정수일 수 있나요?]
아닙니다. $\theta$가 정수이면 $\exp(-2\pi i n\theta) = 1$이므로 지수합은 $\sum f(n) = 0$인데, 결론의 오른쪽은 양수입니다. 그러니 찾은 파동은 상수가 아닌 진짜 파동입니다.
:::

:::check[법을 $2N + 1$ 대신 $N$으로 두면 증명의 어디가 깨지나요?]
$[x] + [y] = 2 \cdot [z]$가 $x + y = 2z$를 뜻하지 않게 됩니다. 예컨대 $N = 5$에서 $\{1, 2, 4\}$에는 세 항 등차수열이 없지만 $2 + 1 = 3$과 $2 \cdot 4 = 8$은 법 $5$로 합동입니다. 그러면 $T(\chi_A, \chi_A, \chi_A)$가 $|A|$보다 커질 수 있습니다.
:::
