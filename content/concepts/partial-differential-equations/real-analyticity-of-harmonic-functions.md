---
title: 조화함수의 해석성
title_en: Real Analyticity of Harmonic Functions
aliases: [조화함수의 테일러 급수, 조화함수의 유일한 연장, 실해석적, unique continuation, Taylor series of a harmonic function]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "35B65", "35B60", "26E05"]
level: grad
summary: "공에서 유계인 조화함수의 고계 편도함수를 상수까지 밝혀 어림하고, 그 어림으로 테일러 급수가 가까운 점에서 원래 함수로 수렴한다는 것을 보인다. 급수의 각 차수 부분은 조화인 동차다항식이다. 그래서 연결 열린집합의 작은 공에서 0 인 조화함수는 전체에서 0 이다."
requires: [open-ball, harmonic-function-in-rn, zero-derivative-on-connected-open-set, weyl-lemma, exponential-power-series, symmetry-of-mixed-partial-derivatives, taylor-theorem, cauchy-schwarz-inequality, connected-space, poisson-kernel-of-a-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet and Neumann Problems 절, 실해석성에 관한 따름정리, laplace.tex:992–1051"
    checked: original
    note: "출처는 오른쪽 변이 실해석적인 푸아송 방정식의 해가 실해석적이라는 더 일반적인 진술을 적고 증명은 밑그림만 준다. 밑그림은 해석적인 특수해를 하나 잡고, 남은 조화함수를 경계 적분으로 적어 복소수 변수까지 넓히는 길이다. 이 항목은 조화함수만 다루고, 기울기의 어림을 되풀이해 편도함수의 크기를 센다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 Poisson kernel and fundamental solution, Corollary 1.12 와 식 (1.16) (p.14)"
    checked: original
    note: "조화함수의 모든 차수의 도함수를 반지름이 절반인 공에서 함수의 상한으로 누르는 어림이다. 상수는 차수와 차원으로 정해진다고만 적고 푸아송 적분에서 얻는다. (1)은 그 상수가 차수에 따라 커지는 모양을 적은 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.1.1소절 Real and imaginary parts of holomorphic functions, Proposition 7.1.3 과 그 뒤의 글 (p.167); 7.1.2소절 Identity and the maximum principle, Theorem 7.1.10 (pp.169–170)"
    checked: original
    note: "평면의 경우이다. Proposition 7.1.3 은 조화함수를 정칙함수의 실수부로 적어 멱급수로 펼치고, 그 급수는 조화인 모든 닫힌 원판에서 수렴한다. Theorem 7.1.10 은 연결 열린집합의 조화함수가 공집합이 아닌 열린집합에서 0 이면 전체에서 0 이라는 것이고 (3)의 뒷부분에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B(p, r)$는 [[open-ball|열린 공]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. 조화함수는 [[weyl-lemma|바일의 보조정리]]의 (4)에 의해 매끄럽다. 편미분의 목록 $\tau = (j_1, \dots, j_N)$에 대하여 $\partial_\tau = \partial_{j_1}\cdots\partial_{j_N}$, $|\tau| = N$으로 쓴다.

$p \in \mathbb{R}^n$이고 $u$가 $p$의 둘레에서 조화라 하자. $h \in \mathbb{R}^n$에 대하여 $T_0(h) = u(p)$이고, $N \ge 1$이면
$$
\begin{aligned}
&T_N(h) \\
&\ = \frac{1}{N!}\sum_{j_1=1}^n\cdots\sum_{j_N=1}^nh_{j_1}\cdots h_{j_N} \\
&\qquad\qquad \cdot \partial_{j_1}\cdots\partial_{j_N}u(p)
\end{aligned}
$$
로 둔다. $u$의 $p$에서의 테일러 급수의 $N$차 부분이다.

(1)과 (2)에서 $r > 0$, $M \ge 0$이고 $u$는 $B(p, r)$에서 조화이며 $|u| \le M$이라 한다. $e$는 자연로그의 밑이다.

1. (**고계 편도함수의 어림**) $|\tau| = N \ge 1$이면
   $$
   |\partial_\tau u(p)| \le \Bigl(\frac{nN}{r}\Bigr)^NM
   $$
   이다.
2. (**테일러 급수**)
   - (i) $N \ge 0$이면 $T_N$은 $N$차 동차다항식이고 $\mathbb{R}^n$에서 조화이며, 모든 $h$에서
     $$
     |T_N(h)| \le \Bigl(\frac{ne\lVert h \rVert}{r}\Bigr)^NM
     $$
     이다. $N = 0$이면 오른쪽은 $M$으로 읽는다.
   - (ii) $\lVert h \rVert < \dfrac{r}{ne + 1}$이면
     $$
     u(p + h) = \sum_{N=0}^\infty T_N(h)
     $$
     이고 급수는 절대수렴한다. $0 \le s < \frac{r}{ne + 1}$이면 $\lVert h \rVert \le s$에서 고르게 수렴한다.
   - (iii) $\lVert h \rVert < \dfrac{r}{n\sqrt{n}\,e}$이면, $T_N(h)$의 정의에 나오는 $n^N$개의 항의 절댓값을 모두 더하고 다시 $N$에 대하여 더한 급수도 수렴한다.
3. (**유일한 연장**) $U \subseteq \mathbb{R}^n$이 연결 열린집합이고 $u$가 $U$에서 조화라 하자. $U$의 한 점에서 $u$와 $u$의 모든 편도함수가 $0$이면 $U$에서 $u = 0$이다. 따라서 $U$에서 조화인 두 함수가 $U$에 포함되는 공집합이 아닌 열린집합에서 같으면 $U$ 전체에서 같다.
4. (매끄럽기만 한 함수는 다르다) $\varphi : \mathbb{R}^n \to \mathbb{R}$가 매끄럽고 어떤 콤팩트 집합 밖에서 $0$이며 영함수가 아니면, $\varphi$는 $\mathbb{R}^n$에서 조화가 아니다.

(2)의 (ii)와 (iii)이 성립하는 것을 $u$가 **실해석적**(real analytic)이라 한다. $p$의 둘레의 한 점이 아니라 조화인 곳의 모든 점에서 그렇다.
:::

:::english
Let $n$ be a natural number. The ball $B(p, r)$, harmonic functions and connected open sets are those of the corresponding entries. Harmonic functions are smooth by statement (4) of Weyl's lemma. For a list $\tau = (j_1, \dots, j_N)$ of partial derivatives write $\partial_\tau = \partial_{j_1}\cdots\partial_{j_N}$ and $|\tau| = N$.

Let $p \in \mathbb{R}^n$ and let $u$ be harmonic near $p$. For $h \in \mathbb{R}^n$ put $T_0(h) = u(p)$ and, for $N \ge 1$, $T_N(h) = \frac{1}{N!}\sum_{j_1=1}^n\cdots\sum_{j_N=1}^nh_{j_1}\cdots h_{j_N}\partial_{j_1}\cdots\partial_{j_N}u(p)$. This is the part of degree $N$ of the Taylor series of $u$ at $p$.

In (1) and (2), $r > 0$, $M \ge 0$, and $u$ is harmonic on $B(p, r)$ with $|u| \le M$. The number $e$ is the base of the natural logarithm.

1. (**Bound for higher partial derivatives**) If $|\tau| = N \ge 1$, then $|\partial_\tau u(p)| \le \bigl(\frac{nN}{r}\bigr)^NM$.
2. (**Taylor series**)
   - (i) For $N \ge 0$, $T_N$ is a homogeneous polynomial of degree $N$ and harmonic on $\mathbb{R}^n$, and $|T_N(h)| \le \bigl(\frac{ne\lVert h \rVert}{r}\bigr)^NM$ for all $h$. For $N = 0$ the right-hand side is read as $M$.
   - (ii) If $\lVert h \rVert < \frac{r}{ne + 1}$, then $u(p + h) = \sum_{N=0}^\infty T_N(h)$ and the series converges absolutely. If $0 \le s < \frac{r}{ne + 1}$, it converges uniformly for $\lVert h \rVert \le s$.
   - (iii) If $\lVert h \rVert < \frac{r}{n\sqrt{n}\,e}$, the series obtained by adding the absolute values of all $n^N$ terms in the definition of $T_N(h)$, and then summing over $N$, also converges.
3. (**Unique continuation**) Let $U \subseteq \mathbb{R}^n$ be a connected open set and $u$ harmonic on $U$. If $u$ and all its partial derivatives vanish at one point of $U$, then $u = 0$ on $U$. Hence two harmonic functions on $U$ that agree on a nonempty open set contained in $U$ agree on all of $U$.
4. (Merely smooth functions are different) If $\varphi : \mathbb{R}^n \to \mathbb{R}$ is smooth, vanishes outside some compact set and is not the zero function, then $\varphi$ is not harmonic on $\mathbb{R}^n$.

When (ii) and (iii) of (2) hold, $u$ is called **real analytic**. This is so not only at one point but at every point where $u$ is harmonic.
:::

## 직관

난로가 없는 방의 한구석에 있는 아주 작은 공 안에서 온도를 완벽하게 알면 방 전체의 온도를 알 수 있습니다. 매끄러운 함수라면 터무니없는 말입니다. 한 곳에서 $0$이다가 다른 곳에서 솟아오르는 매끄러운 함수는 얼마든지 있습니다. 조화함수는 그보다 훨씬 단단합니다. 한 점에서의 모든 편도함수가 그 둘레의 값을 정하고, 그 둘레가 다시 그다음 둘레를 정합니다.

왜 그럴까요? 조화함수의 기울기는 공의 반지름에 반비례하는 크기로 눌립니다. 편도함수도 조화함수이므로 같은 어림을 다시 쓸 수 있습니다. $N$번 미분하려면 반지름을 $N$등분해 한 걸음에 한 몫씩 씁니다. 그러면 $N^N$이 나오는데, 이것은 $N!$과 견주어 $e^N$배를 넘지 않습니다. 테일러 급수의 분모에 있는 $N!$이 그것을 지우고, 남은 것은 등비수열입니다.

## 증명

:::idea
(1)은 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (3)을 반지름이 $r/N$인 공에서 $N$번 되풀이합니다. (2)의 나머지항에서는 미분하는 점이 $p$가 아니라 $p$와 $p + h$ 사이의 점이므로, 쓸 수 있는 공의 반지름이 $r - \lVert h \rVert$로 줄어든다는 데 조심합니다.
:::

:::hint
$N$번 미분할 때 반지름이 $r$인 공을 한 번에 쓰지 말고, 한 번 미분할 때마다 반지름을 $r/N$씩 줄여 보십시오.
:::

:::hint
(3)에서 모든 편도함수가 $0$인 점 전체의 집합은 열린집합입니까, 닫힌집합입니까?
:::

:::proof
$\xi \in \mathbb{R}^n$에 대하여 $\mathsf{D}_\xi g = \sum_{j=1}^n\xi_j\partial_jg$로 쓴다. 이 기호는 이 증명에서만 쓴다.

**(1).** 조금 더 일반으로, $\xi_1, \dots, \xi_N \in \mathbb{R}^n$이면
$$
\begin{aligned}
&|\mathsf{D}_{\xi_1}\cdots\mathsf{D}_{\xi_N}u(p)| \\
&\quad \le \Bigl(\frac{nN}{r}\Bigr)^NM\,\lVert \xi_1 \rVert\cdots\lVert \xi_N \rVert
\end{aligned}
$$
임을 보인다. $\xi_k = e_{j_k}$로 두면 (1)이다. $0 < r' < r$라 하고 $k = 0, \dots, N$에 대하여 $K_k = C(p, r'(1 - \frac{k}{N}))$, $g_k = \mathsf{D}_{\xi_{N-k+1}}\cdots\mathsf{D}_{\xi_N}u$라 하자($g_0 = u$). 매끄러운 조화함수의 편도함수는 조화이므로 $g_k$는 조화이다. $x \in K_{k+1}$이면 $C(x, r'/N) \subseteq K_k$이므로, 공의 푸아송 핵의 (3)에 의해
$$
\begin{aligned}
&|\mathsf{D}_\xi g_k(x)| \le \lVert \xi \rVert\,\lVert \operatorname{grad}g_k(x) \rVert \\
&\quad \le \frac{nN}{r'}\,\lVert \xi \rVert\max_{K_k}|g_k|
\end{aligned}
$$
이다. $k = 0, \dots, N - 1$에서 차례로 쓰면 $K_N = \{p\}$에서 $r$ 대신 $r'$을 쓴 부등식을 얻고, $r' \to r$로 보낸다.

**(2)의 (i).** $T_N(h) = \frac{1}{N!}\mathsf{D}_h^Nu(p)$이다. 방금의 부등식에서 $\xi_k = h$로 두면 $|T_N(h)| \le \frac{N^N}{N!}\bigl(\frac{n\lVert h \rVert}{r}\bigr)^NM$이다. [[exponential-power-series|지수함수의 멱급수]]의 (3)에서 $x = N$으로 두면 $\frac{N^N}{N!} \le e^N$이므로 어림을 얻는다.

$T_N$이 $N$차 동차다항식인 것은 정의에서 나온다. $N \le 1$이면 이계 편도함수가 $0$이다. $N \ge 2$이면 편미분의 순서를 바꿀 수 있으므로([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]) $T_N$을 $h_i$로 편미분하면 $\frac{1}{(N-1)!}\mathsf{D}_h^{N-1}(\partial_iu)(p)$이고, 한 번 더 편미분하여 $i$에 대하여 더하면 $\frac{1}{(N-2)!}\mathsf{D}_h^{N-2}(\operatorname{lap}u)(p) = 0$이다.

**(2)의 (ii).** $\lVert h \rVert < r$라 하고 $\phi(t) = u(p + th)$로 두면 $[0, 1]$에서 $\phi^{(k)}(t) = \mathsf{D}_h^ku(p + th)$이다. $N \ge 1$이면 [[taylor-theorem|테일러의 정리]]의 (1)에 의해
$$
\begin{aligned}
&u(p + h) - \sum_{k=0}^{N-1}T_k(h) \\
&\quad = \frac{1}{N!}\mathsf{D}_h^Nu(p + \theta h)
\end{aligned}
$$
인 $0 < \theta < 1$이 있다. $B(p + \theta h, r - \lVert h \rVert) \subseteq B(p, r)$이므로 (1)의 부등식을 중심이 $p + \theta h$이고 반지름이 $r - \lVert h \rVert$인 공에 쓰면 오른쪽의 크기는
$$
\Bigl(\frac{ne\lVert h \rVert}{r - \lVert h \rVert}\Bigr)^NM
$$
이하이다. $\lVert h \rVert < \frac{r}{ne + 1}$은 $ne\lVert h \rVert < r - \lVert h \rVert$과 같으므로 이때 나머지는 $0$으로 간다. $\lVert h \rVert \le s$이면 괄호 안은 $\frac{nes}{r - s} < 1$ 이하이므로 수렴은 고르다. (i)에 의해 $|T_N(h)|$는 비가 $ne\lVert h \rVert/r < 1$인 등비급수의 항 이하이므로 절대수렴한다.

**(2)의 (iii).** (1)에 의해 $n^N$개의 항의 절댓값의 합은
$$
\begin{aligned}
&\frac{1}{N!}\Bigl(\frac{nN}{r}\Bigr)^NM\,(|h_1| + \dots + |h_n|)^N \\
&\quad \le \Bigl(\frac{ne\sqrt{n}\,\lVert h \rVert}{r}\Bigr)^NM
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|h_1| + \dots + |h_n| \le \sqrt{n}\,\lVert h \rVert$이기 때문이다. 괄호 안이 $1$보다 작으면 등비급수와 비교하여 수렴한다.

**(3).** $Z$를 $u$와 $u$의 모든 편도함수가 $0$인 $U$의 점 전체의 집합이라 하자. 편도함수는 모두 연속이므로 $Z$는 $U$에서 닫혀 있다. $q \in Z$이고 $C(q, r) \subseteq U$이면 $u$는 $B(q, r)$에서 유계이고 $q$에서의 $T_N$이 모두 $0$이므로 (2)에 의해 $B(q, \frac{r}{ne + 1})$에서 $u = 0$이다. 이 공은 $Z$에 포함되므로 $Z$는 열린집합이다. $Z \ne \emptyset$이고 $U$가 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $Z = U$이다. 뒤의 말은 두 함수의 차에 쓴다. 열린집합에서 $0$인 함수의 편도함수는 그 집합에서 모두 $0$이다.

**(4).** $\varphi$가 조화라 하자. 콤팩트 집합은 유계이므로 그 밖에 공이 있고, 그 공에서 $\varphi = 0$이다. $\mathbb{R}^n$은 연결이므로 (3)에 의해 $\varphi = 0$이 되어 모순이다.
:::

## 예시와 반례

:::example[몇 차까지 더하면 충분한가]
삼차원에서 $u$가 반지름 $1$인 공에서 조화이고 $|u| \le 1$일 때, $\lVert h \rVert = 0.05$인 점에서의 값을 중심의 편도함수로 계산한다고 합시다. $9$차까지 더한 것과 $u(p + h)$의 차는 (2)의 증명에 의해
$$
\Bigl(\frac{3e \cdot 0.05}{0.95}\Bigr)^{10} \approx 2.1 \times 10^{-4}
$$
이하입니다. 실제의 오차는 대개 이보다 훨씬 작습니다. (1)의 상수는 모든 조화함수에 한꺼번에 통하도록 넉넉하게 잡은 것입니다.
:::

:::example[일차원에서는 급수가 두 항뿐이다]
$n = 1$이면 조화함수는 일차함수이므로 $T_0$과 $T_1$만 남고 등식은 조화인 구간 전체에서 성립합니다. (2)의 반지름 $\frac{r}{e + 1}$은 충분조건일 뿐입니다.
:::

:::counterexample[초평면에서 0 인 것으로는 모자란다]
$u(x) = x_1$은 $\{x_1 = 0\}$에서 $0$이지만 영함수가 아닙니다. $n \ge 2$이면 이 집합은 점을 무한히 많이 가지지만 공을 포함하지 않습니다. 한 점에서 처음 몇 개의 편도함수가 $0$인 것으로도 모자랍니다. $x_1x_2$는 원점에서 값과 일계 편도함수가 모두 $0$입니다.
:::

:::counterexample[연결이 아닌 열린집합]
떨어진 두 공의 합집합에서 한 공에서는 $0$, 다른 공에서는 $1$인 함수는 조화이고 한 공에서 $0$이지만 영함수가 아닙니다.
:::

## 확인 질문

:::check[방에 난로 하나를 켠 정상 상태에서, 난로와 떨어진 작은 공 안의 온도를 알면 (3)으로 난로 안의 온도도 알 수 있습니까?]
알 수 없습니다. 난로 밖에서 온도는 조화이므로, 난로를 뺀 나머지가 연결이면 (3)에 의해 난로 밖의 온도는 모두 정해집니다. 난로 안에서는 $\operatorname{lap}u = f$이고 $u$가 조화가 아니므로 (3)을 쓸 수 없습니다.
:::

:::check[(2)의 나머지항에서 $r - \lVert h \rVert$ 대신 $r$를 쓰면 무엇이 잘못입니까?]
라그랑주 꼴의 나머지항은 $p$가 아니라 $p + \theta h$에서의 편도함수입니다. $p + \theta h$를 중심으로 하고 $B(p, r)$에 드는 공의 반지름은 $r - \theta\lVert h \rVert$까지이므로, 반지름 $r$인 공에서의 어림을 그 점에 쓸 수 없습니다.
:::
