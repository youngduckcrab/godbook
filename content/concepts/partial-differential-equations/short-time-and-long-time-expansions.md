---
title: 짧은 시간과 긴 시간의 전개
title_en: Short-Time and Long-Time Expansions
aliases: [열핵의 짧은 시간 어림, 열 자취의 점근, 영상 급수와 고유함수 급수, short-time asymptotics of the heat kernel, heat trace asymptotics, image series versus eigenfunction series]
kind: theorem
field: partial-differential-equations
msc: ["35K08", "35B40", "35P20"]
level: grad
summary: "유계 영역의 열핵은 시각이 짧으면 전체 공간의 열핵과 거의 같고, 그 차이는 경계까지의 거리로 눌린다. 그래서 열 자취의 짧은 시간의 크기에서 영역의 부피를 읽을 수 있고, 긴 시간에서는 첫 고윳값을 읽는다. 구간에서는 두 전개를 모두 정확히 적고 어느 쪽을 쓸지 견준다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, distance-to-a-set, heat-kernel-on-rn, initial-value-problem-on-rn, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, mollification-in-l2, dirichlet-eigenvalues-of-a-bounded-open-set, boundary-continuity-by-barriers, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-problem-on-a-domain, dirichlet-heat-kernel-of-a-domain, maximum-principle-for-parabolic-equations, theta-function, theta-transformation-formula, separation-on-boxes-discs-and-balls]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2 The heat equation on a finite interval, 식 (739), (740)과 뒤의 설명 (pp.208–209)"
    checked: original
    note: "출처는 구간의 같은 해를 라플라스 변환으로 영상의 급수로, 변수분리로 사인 급수로 적고, 짧은 시간에는 앞의 것이, 긴 시간에는 뒤의 것이 계산하기 좋다고 설명한다. (4)와 (5)는 그 견줌을 열 자취의 등식과 오차의 부등식으로 적은 것이다. (1)–(3)의 진술의 틀은 열핵의 점근에 관한 표준적인 것이고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이며 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]]이다. 디리클레 고윳값의 목록 $(\lambda_k)$는 [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]], 열핵 $p_\Omega$와 열 자취 $\sum_ke^{-\lambda_kt}$, $\operatorname{vol}(\Omega)$는 [[dirichlet-heat-kernel-of-a-domain|영역의 열핵과 열 자취]], $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 것이다. $y \in \Omega$에서 $\delta(y)$는 $y$와 $\partial\Omega$ 사이의 [[distance-to-a-set|거리]]이고 양수이다.

다음이 성립한다.

1. (**경계를 느끼기 전**) $y \in \Omega$이고 $0 < t \le \dfrac{\delta(y)^2}{2n}$이면 모든 $x \in \overline{\Omega}$에서
   $$
   \begin{aligned}
   0 &\le \mathsf{K}^n_{4\pi t}(x - y) - p_\Omega(x, y, t) \\
   &\le \frac{1}{(4\pi t)^{n/2}}\,e^{-\delta(y)^2/(4t)}
   \end{aligned}
   $$
   이다.
2. (**짧은 시간: 부피**) $t \to 0+$일 때
   $$
   (4\pi t)^{n/2}\sum_{k=1}^{\infty} e^{-\lambda_kt} \to \operatorname{vol}(\Omega)
   $$
   이다.
3. (**긴 시간: 첫 고윳값**) $m$이 $\lambda_1$의 중복도이면, $\Omega$만으로 정해지는 실수 $C$가 있어 $t \ge 1$에서
   $$
   \begin{aligned}
   0 &\le \sum_{k=1}^{\infty} e^{-\lambda_kt} - m\,e^{-\lambda_1t} \\
   &\le C\,e^{-\lambda_{m+1}t}
   \end{aligned}
   $$
   이다. 따라서 $t \to \infty$일 때 $e^{\lambda_1t}\sum_ke^{-\lambda_kt} \to m$이다.
4. (**구간의 정확한 식**) $\ell > 0$이고 $\Omega = (0, \ell)$이면 모든 $t > 0$에서
   $$
   \begin{aligned}
   &\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2} = \frac{\ell}{\sqrt{4\pi t}} - \frac{1}{2} \\
   &\quad + \frac{\ell}{\sqrt{\pi t}}\sum_{i=1}^{\infty} e^{-i^2\ell^2/t}
   \end{aligned}
   $$
   이다.
5. (**앞부분만 쓸 때의 오차**) (4)의 왼쪽을 $\Theta(t)$라 하자. $0 < t \le \ell^2$이면
   $$
   \begin{aligned}
   0 &\le \Theta(t) - \Bigl(\frac{\ell}{\sqrt{4\pi t}} - \frac{1}{2}\Bigr) \\
   &\le \frac{2\ell}{\sqrt{\pi t}}\,e^{-\ell^2/t}
   \end{aligned}
   $$
   이고, $t \ge \ell^2/50$이면
   $$
   \begin{aligned}
   0 &\le \Theta(t) - e^{-\pi^2t/\ell^2} \\
   &\le 2e^{-4\pi^2t/\ell^2}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a nonempty bounded open subset of $\mathbb{R}^n$ satisfying the exterior ball condition at every boundary point. Let $(\lambda_k)$ be its Dirichlet eigenvalues, $p_\Omega$ its Dirichlet heat kernel, $\mathsf{K}^n_{4\pi t}$ the heat kernel of $\mathbb{R}^n$, and $\delta(y)$ the distance from $y \in \Omega$ to $\partial\Omega$.

1. (**Before the boundary is felt**) If $y \in \Omega$ and $0 < t \le \delta(y)^2/(2n)$, then $0 \le \mathsf{K}^n_{4\pi t}(x - y) - p_\Omega(x, y, t) \le (4\pi t)^{-n/2}e^{-\delta(y)^2/(4t)}$ for all $x \in \overline{\Omega}$.
2. (**Short times: the volume**) $(4\pi t)^{n/2}\sum_ke^{-\lambda_kt} \to \operatorname{vol}(\Omega)$ as $t \to 0+$.
3. (**Long times: the first eigenvalue**) If $m$ is the multiplicity of $\lambda_1$, there is $C$ depending only on $\Omega$ with $0 \le \sum_ke^{-\lambda_kt} - me^{-\lambda_1t} \le Ce^{-\lambda_{m+1}t}$ for $t \ge 1$. Hence $e^{\lambda_1t}\sum_ke^{-\lambda_kt} \to m$ as $t \to \infty$.
4. (**Exact formula on an interval**) If $\ell > 0$ and $\Omega = (0, \ell)$, then for all $t > 0$
   $$
   \begin{aligned}
   &\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2} = \frac{\ell}{\sqrt{4\pi t}} - \frac{1}{2} \\
   &\quad + \frac{\ell}{\sqrt{\pi t}}\sum_{i=1}^{\infty} e^{-i^2\ell^2/t} .
   \end{aligned}
   $$
5. (**Error of the leading terms**) Let $\Theta(t)$ be the left-hand side of (4). If $0 < t \le \ell^2$, then $0 \le \Theta(t) - (\ell/\sqrt{4\pi t} - 1/2) \le 2\ell(\pi t)^{-1/2}e^{-\ell^2/t}$. If $t \ge \ell^2/50$, then $0 \le \Theta(t) - e^{-\pi^2t/\ell^2} \le 2e^{-4\pi^2t/\ell^2}$.
:::

## 직관

열은 시각 $t$ 동안 대략 $\sqrt{t}$만큼 퍼집니다. 경계까지의 거리 $\delta$가 $\sqrt{t}$보다 훨씬 크면 그 점에 놓은 열은 아직 경계에 닿지 않았고, 영역 안에 있는지 전체 공간에 있는지 구별하지 못합니다. (1)의 $e^{-\delta^2/(4t)}$이 경계의 소식이 이르는 정도를 잰 것입니다.

그러면 시각이 짧을 때 대각선의 값 $p_\Omega(x, x, t)$는 경계에 아주 가까운 점을 빼고는 모두 $(4\pi t)^{-n/2}$입니다. 적분하면 부피가 나옵니다. 고윳값의 목록만 가진 사람이 영역의 부피를 알아낼 수 있다는 뜻입니다.

(4)의 $-\frac{1}{2}$은 다음으로 큰 항이고 경계가 낸 몫입니다. 끝점 하나가 $\frac{1}{4}$씩 열 자취를 줄입니다. 나머지 항은 $e^{-\ell^2/t}$의 크기라 $t$가 작으면 보이지 않습니다.

같은 함수에 전개가 둘이면 시각에 맞추어 고르면 됩니다. 고유함수 쪽은 시간이 길수록, 영상 쪽은 짧을수록 좋습니다. 두 쪽이 함께 나쁜 시각은 없습니다.

## 증명

:::idea
(1)은 점 $y$ 둘레에 모인 처음 온도로 전체 공간의 해와 영역의 해를 만들어 견준다. 둘의 차는 처음에 $0$이고, 경계에서는 멀리서 온 열핵의 값이며, 그 값은 짧은 시간 동안 늘기만 한다. (2)는 (1)을 대각선에서 적분하고, (4)는 세타 함수의 변환식이다.
:::

:::hint
$\lVert x - y \rVert \ge \varrho$이면 $0 < s \le \varrho^2/(2n)$에서 $\mathsf{K}^n_{4\pi s}(x - y)$는 얼마 이하인가? $s$에 대해 늘어나는가?
:::

:::hint
(2)의 아래쪽 어림에서는 경계까지의 거리가 $\delta_0$보다 큰 점에서만 적분하라.
:::

:::proof
**(1).** 왼쪽 부등식은 영역의 열핵의 (4)이다. 오른쪽을 본다. $\delta = \delta(y)$라 하면 $\partial\Omega$가 닫힌집합이고 $y \notin \partial\Omega$이므로 $\delta > 0$이다. $B(y, \delta) \subseteq \Omega$이다. 이 공의 점 $z$가 $\Omega$에 들지 않으면 $y$와 $z$를 잇는 선분에 $\partial\Omega$의 점이 있고, 그 점은 $y$에서 $\delta$보다 가까우므로 모순이기 때문이다.

$0 < \eta < \delta$라 하고 $f(z) = \varrho_\eta(y - z)$로 둔다. $\varrho_\eta$는 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 핵이다. $f$는 $\Omega$의 매끄러운 시험함수이고 $0$ 이상이며 $C(y, \eta)$ 밖에서 $0$이고 적분이 $1$이다. $u$를 $\Omega$에서 $f$의 [[dirichlet-heat-problem-on-a-domain|열흐름]], $v$를 $f$를 $0$으로 늘인 함수의 [[initial-value-problem-on-rn|열핵 적분]]이라 하고
$$
\varrho = \delta - \eta, \quad 0 < t_0 \le \frac{\varrho^2}{2n}
$$
이라 하자. $v - u$는 $\overline{\Omega} \times [0, t_0]$에서 연속이고 안에서 열방정식의 해이며 $t = 0$에서 $0$이다. $x \in \partial\Omega$, $0 < s \le t_0$이면 $C(y, \eta)$의 모든 점 $z$에서 $\lVert x - z \rVert \ge \varrho$이므로
$$
\begin{aligned}
&(v - u)(x, s) \\
&\ = \int_\Omega \mathsf{K}^n_{4\pi s}(x - z)f(z)\,dz \\
&\ \le \frac{1}{(4\pi s)^{n/2}}e^{-\varrho^2/(4s)} \\
&\ \le \frac{1}{(4\pi t_0)^{n/2}}e^{-\varrho^2/(4t_0)}
\end{aligned}
$$
이다. 마지막 부등식은 ℝⁿ 의 열핵의 (8)이다. [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)에 의해 같은 상한이 $\overline{\Omega} \times [0, t_0]$ 전체에서 성립한다. 특히 $x \in \Omega$, $t = t_0$에서
$$
\begin{aligned}
&\int_\Omega \bigl(\mathsf{K}^n_{4\pi t_0}(x - z) \\
&\qquad - p_\Omega(x, z, t_0)\bigr)f(z)\,dz \\
&\quad \le \frac{1}{(4\pi t_0)^{n/2}}e^{-(\delta - \eta)^2/(4t_0)}
\end{aligned}
$$
이다. $t_0 < \delta^2/(2n)$을 고정하고 $\eta \to 0$으로 보내면 왼쪽은 괄호 안의 연속함수의 $z = y$에서의 값으로 가므로(매끄럽게 하기의 (4)의 (i)) 부등식을 얻는다. $t_0 = \delta^2/(2n)$과 $x \in \partial\Omega$에서는 양변이 $(x, t)$에 대해 연속이므로 극한으로 얻는다.

**(2).** 영역의 열핵의 (5)에 의해 $(4\pi t)^{n/2}\sum_ke^{-\lambda_kt} \le \operatorname{vol}(\Omega)$이다. $\delta_0 > 0$에 대하여 $V(\delta_0) = \{x \in \Omega : \delta(x) > \delta_0\}$로 두면 거리가 연속이므로 열린집합이다. $0 < t \le \delta_0^2/(2n)$이면 $x \in V(\delta_0)$에서 (1)을 $y = x$로 써서
$$
\begin{aligned}
&(4\pi t)^{n/2}p_\Omega(x, x, t) \\
&\quad \ge 1 - e^{-\delta(x)^2/(4t)} \\
&\quad \ge 1 - e^{-\delta_0^2/(4t)}
\end{aligned}
$$
이다. $p_\Omega \ge 0$이므로 $\Omega$에서 적분하면
$$
\begin{aligned}
&(4\pi t)^{n/2}\sum_{k=1}^{\infty} e^{-\lambda_kt} \\
&\quad \ge \bigl(1 - e^{-\delta_0^2/(4t)}\bigr)\operatorname{vol}(V(\delta_0))
\end{aligned}
$$
이다. $q$가 자연수일 때 $V(1/q)$는 커지는 열린집합의 열이고 합집합이 $\Omega$이므로, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (7)을 $J_\Omega1$에 쓰면 $\operatorname{vol}(V(1/q)) \to \operatorname{vol}(\Omega)$이다. $\varepsilon > 0$이면 $\operatorname{vol}(V(\delta_0)) > \operatorname{vol}(\Omega) - \varepsilon$인 $\delta_0$을 잡고 $t \to 0+$로 보낸다.

**(3).** $k > m$이면 $\lambda_k \ge \lambda_{m+1}$이므로 $t \ge 1$에서
$$
\begin{aligned}
&\sum_{k > m} e^{-\lambda_kt} = \sum_{k > m} e^{-\lambda_k}e^{-\lambda_k(t - 1)} \\
&\quad \le e^{\lambda_{m+1}}\Bigl(\sum_{k > m} e^{-\lambda_k}\Bigr)e^{-\lambda_{m+1}t}
\end{aligned}
$$
이다. 괄호 안은 고유함수의 크기 항목의 (4)에 의해 유한하다. $\lambda_{m+1} > \lambda_1$이므로 마지막 문장이 나온다.

**(4).** [[theta-function|세타 함수]]를 $\mathsf{T}$라 하고 $s = \pi t/\ell^2$으로 두면 $\Theta(t) = \frac{1}{2}(\mathsf{T}(s) - 1)$이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (2)에 의해
$$
\begin{aligned}
\Theta(t) &= \frac{1}{2\sqrt{s}} - \frac{1}{2} \\
&\quad + \frac{1}{\sqrt{s}}\sum_{i=1}^{\infty} e^{-\pi i^2/s}
\end{aligned}
$$
이고 $1/\sqrt{s} = \ell/\sqrt{\pi t}$, $\pi/s = \ell^2/t$이다.

**(5).** 두 왼쪽 부등식은 빠뜨린 항이 모두 $0$ 이상이기 때문이다. $a = e^{-\ell^2/t}$이면 $t \le \ell^2$에서 $a \le e^{-1}$이고 $\sum_ia^{i^2} \le \sum_ia^i = a/(1 - a) \le 2a$이다. 이것을 (4)에 넣으면 첫 오차이다. $b = e^{-\pi^2t/\ell^2}$이라 하자. $k \ge 2$이면 $k^2 \ge 4 + 5(k - 2)$이므로($(k - 2)(k - 3) \ge 0$)
$$
\sum_{k=2}^{\infty} b^{k^2} \le \frac{b^4}{1 - b^5}
$$
이다. $t \ge \ell^2/50$이면 $b^5 \le e^{-\pi^2/10} < \frac{1}{2}$이므로 오른쪽은 $2b^4$ 이하이다.
:::

## 예시와 반례

:::example[어느 전개를 쓸까]
길이 $1$인 구간의 열 자취입니다. 앞부분은 (5)에서 견준 것입니다.

| $t$ | $\frac{1}{\sqrt{4\pi t}} - \frac{1}{2}$ | $e^{-\pi^2t}$ | 참값 |
|---|---|---|---|
| $0.01$ | $2.320948$ | $0.906018$ | $2.320948$ |
| $0.1$ | $0.392062$ | $0.372708$ | $0.392143$ |
| $0.15$ | $0.228366$ | $0.227537$ | $0.230220$ |
| $0.2$ | $0.130783$ | $0.138911$ | $0.139283$ |
| $0.5$ | $-0.101058$ | $0.007192$ | $0.007192$ |

바뀌는 곳은 $t$가 $0.15$를 조금 넘는 때, 곧 길이의 제곱의 $0.15$배쯤입니다. 그 둘레에서도 어느 쪽이든 오차가 $0.003$을 넘지 않습니다. 바뀌는 곳은 무엇을 계산하는지에 따라 조금 다릅니다. [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 예에서 공의 가운데 온도는 반지름의 제곱의 $0.2$배를 조금 넘는 곳에서 바뀌었습니다.
:::

:::example[정사각형의 둘레가 보인다]
$\Omega = (0, 1)^2$의 열 자취는 구간의 열 자취의 제곱이므로, $t$가 작으면 지수적으로 작은 항을 빼고
$$
\begin{aligned}
&\Bigl(\frac{1}{\sqrt{4\pi t}} - \frac{1}{2}\Bigr)^2 \\
&\quad = \frac{1}{4\pi t} - \frac{4}{8\sqrt{\pi t}} + \frac{1}{4}
\end{aligned}
$$
입니다. 첫 항의 분자 $1$은 넓이입니다. 둘째 항의 분자 $4$는 둘레의 길이입니다. 변의 길이가 $\ell_1$, $\ell_2$인 직사각형에서도 둘째 항은 $-2(\ell_1 + \ell_2)/(8\sqrt{\pi t})$입니다. (2)가 읽어 낸 부피 다음으로 큰 정보가 경계의 크기라는 것을 이 예가 보여 줍니다.
:::

:::counterexample[(1)은 경계 가까이에서 고르지 않다]
$y$가 경계로 가면 $\delta(y) \to 0$이고 (1)이 말하는 시각의 범위도 $0$으로 줄어듭니다. 이것은 증명의 약점이 아닙니다. 구간 $(0, 1)$에서 $x = y$가 $0$으로 가면 어느 $t$에서든 $p_\Omega(y, y, t) \to 0$이지만 $\mathsf{K}_{4\pi t}(0) = (4\pi t)^{-1/2}$은 그대로입니다. 그래서 두 핵의 비가 $1$로 가는 것은 $\Omega$ 전체에서 고르지 않고, (2)의 증명에서는 경계 둘레를 떼어 내야 합니다.
:::

## 확인 질문

:::check[두 영역의 디리클레 고윳값의 목록이 같으면 무엇이 같나요?]
목록이 같으면 열 자취가 같으므로 (2)에 의해 부피가 같습니다. 두 영역은 모두 바깥 공 조건을 만족해야 합니다. 차원이 다른 두 영역의 목록은 같을 수 없습니다. 그러면 $t \to 0+$에서 $t^{n/2}$을 곱한 것이 양수로 가는 $n$이 둘이 되기 때문입니다.
:::

:::check[(1)에서 t 의 범위를 δ²/(2n) 까지로 제한한 까닭은 무엇인가요?]
거리 $\delta$인 곳의 열핵의 값은 $t = \delta^2/(2n)$까지 늘어나다가 그 뒤로 줄어듭니다. 경계에서 차이의 최댓값을 마지막 시각의 값으로 적으려면 그때까지 늘기만 해야 합니다. 더 긴 시간에는 봉우리의 값 $(2\pi\delta^2/n)^{-n/2}e^{-n/2}$을 대신 쓰면 부등식은 여전히 얻지만 작은 값이 아닙니다.
:::
