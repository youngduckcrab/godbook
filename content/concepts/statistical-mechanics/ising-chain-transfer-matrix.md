---
title: 1차원 이징 모형과 전달행렬
title_en: The One-Dimensional Ising Model and the Transfer Matrix
aliases: [전달행렬, 1차원 이징 모형, 이징 사슬, 전달행렬 방법, transfer matrix, Ising chain, one-dimensional Ising model]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B23"]
level: undergrad
summary: 꼭짓점이 원이나 한 줄로 이어진 그래프 위의 이징 모형의 분배함수를 2×2 행렬의 거듭제곱으로 쓴다. 원의 경우 분배함수는 전달행렬의 두 고윳값의 거듭제곱의 합이다. 꼭짓점마다의 분배함수의 로그는 두 경우에 모두 큰 고윳값의 로그로 수렴하고, 이 극한은 외부장의 함수로 무한 번 미분가능하다. 그래서 1차원에서는 외부장이 0을 지날 때 자화가 끊기지 않는다.
requires: [function, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, graph, spanning-tree-count-examples, spectra-of-cycles-and-paths, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, trace, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, derivative, derivative-rules, chain-rule, higher-derivative, ising-model-on-a-finite-graph]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.3절의 1차원 이징 모형 부분, 식 (2.31)–(2.37) (p.9), 식 (2.38)–(2.40)과 그 아래 문장 (p.10)"
    checked: original
    note: "출처는 원의 경우만, 외부장이 0일 때 전달행렬의 대각합으로 분배함수를 구하고 극한이 역온도의 해석함수이므로 상전이가 없다고 적는다. 이 항목은 외부장이 있는 경우와 한 줄로 이어진 경우를 함께 다룬다. 출처는 고윳값과 대각화를 쓰고, 이 항목은 행렬의 이차식에서 나오는 점화식을 쓴다. 외부장이 0일 때 (3)의 극한은 출처의 (2.39)–(2.40)이다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
이징 모형과 분배함수는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이다. 꼭짓점 $N$개인 사이클 그래프($N \ge 3$)는 [[spanning-tree-count-examples|생성나무 개수의 예]], 꼭짓점 $N$개인 경로 그래프($N \ge 1$)는 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 것이고, 둘 다 꼭짓점이 $1, \dots, N$이다. $\beta$와 $h$는 실수이다. 모든 변의 상호작용이 $\beta$이고 모든 꼭짓점의 외부장이 $h$일 때, 사이클 그래프 위의 분배함수를 $Z^{\circ}_N$, 경로 그래프 위의 분배함수를 $Z^{-}_N$으로 쓴다. [[matrix|행렬]]
$$
T =
\begin{pmatrix}
\exp(\beta + h) & \exp(-\beta) \\
\exp(-\beta) & \exp(\beta - h)
\end{pmatrix}
$$
를 **전달행렬**(transfer matrix)이라 한다.
$$
\begin{aligned}
&r(h) \\
&= \sqrt{\exp(2\beta)(\sinh h)^2 + \exp(-2\beta)}, \\
&\lambda_{\pm}(h) = \exp(\beta)\cosh h \pm r(h)
\end{aligned}
$$
로 두자. 그러면 다음이 성립한다.

1. (원의 분배함수) $N \ge 3$이면
   $$
   \begin{aligned}
   Z^{\circ}_N &= \operatorname{tr}(T^N) \\
   &= \lambda_+(h)^N + \lambda_-(h)^N
   \end{aligned}
   $$
   이다. $\lambda_+(h) + \lambda_-(h) = 2\exp(\beta)\cosh h$이고 $\lambda_+(h)\lambda_-(h) = 2\sinh(2\beta)$이며 $\lambda_+(h) > |\lambda_-(h)|$이다. 특히 $h = 0$이면 $\lambda_+(0) = 2\cosh\beta$, $\lambda_-(0) = 2\sinh\beta$이다.
2. (한 줄의 분배함수) $u$가 성분이 차례로 $\exp(h/2)$, $\exp(-h/2)$인 $2 \times 1$ 행렬이면 모든 $N \ge 1$에서
   $$
   Z^{-}_N = u^{T}\,T^{N-1}\,u
   $$
   이다. $u^T$는 $u$의 전치행렬이고 $T^0 = I_2$이다. 또 $N \ge 3$이면 $|\ln Z^{\circ}_N - \ln Z^{-}_N| \le |\beta|$이다.
3. (꼭짓점마다의 극한) $N$이 $\infty$로 갈 때 $N^{-1}\ln Z^{\circ}_N$과 $N^{-1}\ln Z^{-}_N$은 모두
   $$
   \psi(h) = \ln \lambda_+(h)
   $$
   로 수렴한다.
4. (극한은 매끄럽다) $\psi : \mathbb{R} \to \mathbb{R}$는 $h$의 함수로 무한 번 미분가능하고
   $$
   \psi'(h) = \frac{\exp(\beta)\sinh h}{r(h)}
   $$
   이다. 특히 $\psi'$은 연속이고 $\psi'(0) = 0$이다.
:::

:::english
Let $\beta$ and $h$ be real. $Z^{\circ}_N$ denotes the partition function of the Ising model on the cycle graph with vertices $1, \dots, N$ ($N \ge 3$), and $Z^{-}_N$ that on the path graph with vertices $1, \dots, N$ ($N \ge 1$), where every edge has coupling $\beta$ and every vertex has field $h$. The matrix $T$ with rows $(\exp(\beta + h), \exp(-\beta))$ and $(\exp(-\beta), \exp(\beta - h))$ is called the **transfer matrix**. Put $r(h) = \sqrt{\exp(2\beta)(\sinh h)^2 + \exp(-2\beta)}$ and $\lambda_{\pm}(h) = \exp(\beta)\cosh h \pm r(h)$. The following hold.

1. (Partition function of the cycle) For $N \ge 3$, $Z^{\circ}_N = \operatorname{tr}(T^N) = \lambda_+(h)^N + \lambda_-(h)^N$. Moreover $\lambda_+(h) + \lambda_-(h) = 2\exp(\beta)\cosh h$, $\lambda_+(h)\lambda_-(h) = 2\sinh(2\beta)$ and $\lambda_+(h) > |\lambda_-(h)|$. In particular $\lambda_+(0) = 2\cosh\beta$ and $\lambda_-(0) = 2\sinh\beta$.
2. (Partition function of the path) Let $u$ be the $2 \times 1$ matrix with entries $\exp(h/2)$, $\exp(-h/2)$. Then $Z^{-}_N = u^T T^{N-1}u$ for all $N \ge 1$, where $u^T$ is the transpose of $u$ and $T^0 = I_2$. If $N \ge 3$, then $|\ln Z^{\circ}_N - \ln Z^{-}_N| \le |\beta|$.
3. (Limit per vertex) As $N \to \infty$, both $N^{-1}\ln Z^{\circ}_N$ and $N^{-1}\ln Z^{-}_N$ converge to $\psi(h) = \ln \lambda_+(h)$.
4. (The limit is smooth) As a function of $h$, $\psi$ is infinitely differentiable on $\mathbb{R}$, and $\psi'(h) = \exp(\beta)\sinh h / r(h)$. In particular $\psi'$ is continuous and $\psi'(0) = 0$.
:::

## 직관

한 줄로 늘어선 스핀의 가중치는 이웃한 두 스핀마다 하나씩 있는 인수의 곱입니다. 왼쪽부터 차례로 더해 나가면, 지금까지 더한 결과를 기억하는 데 필요한 것은 마지막 스핀이 $1$일 때의 합과 $-1$일 때의 합, 수 두 개뿐입니다. 스핀을 하나 더 붙이면 이 두 수가 새 두 수로 바뀌고, 그 규칙은 언제나 같은 $2 \times 2$ 행렬입니다. 그래서 배열 $2^N$개의 합이 행렬의 $N$제곱이 됩니다.

$N$이 크면 큰 고윳값이 지배합니다. $\lambda_-$의 절댓값이 $\lambda_+$보다 작아서 $N$제곱을 하면 상대적으로 사라지기 때문입니다. 한 줄이든 원이든 차이는 끝의 변 하나뿐이고, $N$으로 나누면 보이지 않습니다.

유한한 $N$에서 $N^{-1}\ln Z^{\circ}_N$을 $h$로 미분하면 스핀 하나의 기댓값입니다. 그래서 $\psi'(h)$를 $N$이 큰 극한에서의 스핀 하나의 평균으로 읽습니다. $\beta$가 아무리 커도 근호 안의 $\exp(-2\beta)$가 $0$이 되지는 않으므로 $h = 0$에서 끊기지 않고 $0$을 지납니다. 외부장을 없애면 자석의 성질도 사라진다는 뜻이고, 이것이 1차원에는 상전이가 없다는 말의 내용입니다. 다만 $\beta$가 크면 $h = 0$ 근처에서 매우 가파르게 변합니다.

## 증명

:::idea
$T$의 거듭제곱의 성분은 스핀의 경로를 따라간 가중치의 합이다. $T$는 $T^2 = pT - qI_2$를 만족하므로 $\operatorname{tr}(T^N)$은 두 항짜리 점화식을 만족하고, $\lambda_+^N + \lambda_-^N$도 같은 점화식과 같은 처음 값을 갖는다.
:::

:::hint
사이클의 가중치에서 꼭짓점 $j$의 $h\sigma_j$를 반으로 나누어 양쪽 변에 붙여 보자. 변마다의 인수가 $T$의 성분이 되는가?
:::

:::hint
원의 가중치와 한 줄의 가중치는 배열마다 어떤 인수만큼 다른가?
:::

:::hint
(4)에서는 $\sinh h$, $\cosh h$, $1/r(h)$의 거듭제곱의 곱을 유한 개 더한 함수의 모임을 생각하자.
:::

:::proof
$T$의 첫째와 둘째 행과 열을 스핀 $1$과 $-1$에 대응시키고, $a, b \in \{-1, 1\}$에 해당하는 성분을 $T(a, b)$로 쓰면
$$
T(a, b) = \exp\Bigl(\beta ab + \frac{h(a + b)}{2}\Bigr)
$$
이다. 네 경우를 넣어 보면 확인된다.

**거듭제곱의 성분.** $M \ge 1$이면
$$
T^M(a, b) = \sum_{\sigma} \prod_{j=1}^{M} T(\sigma_j, \sigma_{j+1})
$$
이다. 합은 $\sigma_1 = a$, $\sigma_{M+1} = b$인 $\sigma \in \{-1, 1\}^{\{1, \dots, M+1\}}$ 위의 합이다. $M = 1$이면 분명하고, $M$에서 성립하면 $T^{M+1}(a, b) = \sum_{c} T^M(a, c)\,T(c, b)$([[matrix-product|행렬의 곱]]의 (2))에서 $c$를 $\sigma_{M+1}$로 보면 $M + 1$에서 성립한다.

**(1)의 증명.** 사이클 그래프에서 $\sigma_{N+1} = \sigma_1$로 약속하면, 꼭짓점마다의 $h\sigma_j$를 반씩 나누어 양쪽 변에 붙여
$$
\begin{aligned}
&\sum_{j=1}^{N} \beta\sigma_j\sigma_{j+1} + \sum_{j=1}^{N} h\sigma_j \\
&= \sum_{j=1}^{N} \Bigl(\beta\sigma_j\sigma_{j+1} + \frac{h(\sigma_j + \sigma_{j+1})}{2}\Bigr)
\end{aligned}
$$
로 쓸 수 있다. $N \ge 3$이므로 $\{j, j+1\}$ ($j < N$)과 $\{N, 1\}$은 서로 다른 $N$개의 변이다. 따라서 가중치는 $\prod_{j=1}^{N} T(\sigma_j, \sigma_{j+1})$이고, $\sigma_1 = a$인 것끼리 묶으면 $Z^{\circ}_N = \sum_a T^N(a, a) = \operatorname{tr}(T^N)$이다.

$p = \exp(\beta + h) + \exp(\beta - h) = 2\exp(\beta)\cosh h$이고 $q = \exp(2\beta) - \exp(-2\beta) = 2\sinh(2\beta)$라 하자. $T^2$을 직접 계산하면 $T^2 = pT - qI_2$이다. 실제로 대각성분은 $\exp(2\beta \pm 2h) + \exp(-2\beta) = p\exp(\beta \pm h) - q$이고, 나머지 두 성분은 $p\exp(-\beta)$이다. $T^N$을 곱하고 대각합을 취하면([[trace|대각합]]의 (1), (2))
$$
\operatorname{tr}(T^{N+2}) = p\operatorname{tr}(T^{N+1}) - q\operatorname{tr}(T^N)
$$
이 모든 $N \ge 0$에서 성립하고, $\operatorname{tr}(T^0) = 2$, $\operatorname{tr}(T) = p$이다.

한편 $\lambda_+ + \lambda_- = p$이고, $(\cosh h)^2 - (\sinh h)^2 = 1$([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]])이므로
$$
\begin{aligned}
\lambda_+\lambda_- &= \exp(2\beta)(\cosh h)^2 - r(h)^2 \\
&= \exp(2\beta) - \exp(-2\beta) = q
\end{aligned}
$$
이다. 따라서 $\lambda_\pm^2 = p\lambda_\pm - q$이고, $s_N = \lambda_+^N + \lambda_-^N$도 $s_{N+2} = p\,s_{N+1} - q\,s_N$, $s_0 = 2$, $s_1 = p$를 만족한다. 두 수열이 처음 두 값과 점화식이 같으므로 귀납법으로 모든 $N \ge 0$에서 $\operatorname{tr}(T^N) = s_N$이다.

$r(h) > 0$이고 $\cosh h > 0$이므로 $\lambda_+ > 0$이고, $\lambda_+^2 - \lambda_-^2 = 4\exp(\beta)\cosh h \cdot r(h) > 0$이다. 따라서 $\lambda_+ > |\lambda_-|$이다. $h = 0$이면 $r(0) = \exp(-\beta)$이므로 $\lambda_\pm(0) = \exp(\beta) \pm \exp(-\beta)$이다.

**(2)의 증명.** 경로 그래프의 변은 $\{j, j+1\}$ ($1 \le j \le N - 1$)이다. $h\sigma_j$를 반씩 나누면 양 끝에서 $h\sigma_1/2$과 $h\sigma_N/2$이 남으므로 가중치는
$$
\exp\Bigl(\frac{h(\sigma_1 + \sigma_N)}{2}\Bigr) \prod_{j=1}^{N-1} T(\sigma_j, \sigma_{j+1})
$$
이다. $N = 1$이면 가운데 곱은 빈 곱이고 이 수는 $\exp(h\sigma_1)$이다. 거듭제곱의 성분의 식으로 $\sigma_1 = a$, $\sigma_N = b$인 것끼리 묶으면 $N \ge 2$에서 $Z^{-}_N = \sum_{a, b} u(a)\,T^{N-1}(a, b)\,u(b)$이고, $N = 1$이면 $u^T u = \exp(h) + \exp(-h)$이다.

$N \ge 3$이라 하자. 같은 배열 $\sigma$의 원에서의 가중치는 한 줄에서의 가중치의 $\exp(\beta\sigma_N\sigma_1)$배이고, 이 수는 $\exp(-|\beta|)$ 이상 $\exp(|\beta|)$ 이하이다. 더하면 $\exp(-|\beta|)Z^{-}_N \le Z^{\circ}_N \le \exp(|\beta|)Z^{-}_N$이고, 로그를 취하면 된다.

**(3)의 증명.** $\kappa = \lambda_-/\lambda_+$로 두면 (1)에 의해 $|\kappa| < 1$이고
$$
\frac{\ln Z^{\circ}_N}{N} = \ln \lambda_+ + \frac{\ln(1 + \kappa^N)}{N}
$$
이다. $N \ge 1$이면 $|\kappa^N| \le |\kappa|$이므로 $1 - |\kappa| \le 1 + \kappa^N \le 2$이고, $\ln(1 + \kappa^N)$의 절댓값은 $N$과 관계없는 수 $\ln 2 - \ln(1 - |\kappa|)$ 이하이다. 따라서 둘째 항은 $0$으로 수렴한다([[squeeze-lemma|조임 정리]]의 (1)). (2)에 의해 $|N^{-1}\ln Z^{\circ}_N - N^{-1}\ln Z^{-}_N| \le |\beta|/N$이므로 $N^{-1}\ln Z^{-}_N$도 같은 수로 수렴한다.

**(4)의 증명.** $h$의 함수 $g(h) = \exp(2\beta)(\sinh h)^2 + \exp(-2\beta)$는 값이 양수이고 미분가능하며 $g'(h) = 2\exp(2\beta)\sinh h\cosh h$이다. $r = \exp(\frac{1}{2}\ln g)$([[laws-of-logarithm|로그의 성질]]의 (4))이므로 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $r$는 미분가능하고
$$
r' = \frac{g'}{2g}\,r = \frac{\exp(2\beta)\sinh h\cosh h}{r}
$$
이다. 따라서 $\lambda_+' = \exp(\beta)\sinh h + r'$이고
$$
\begin{aligned}
&r\,\lambda_+' \\
&= \exp(\beta)\sinh h\,\bigl(r + \exp(\beta)\cosh h\bigr) \\
&= \exp(\beta)\sinh h\;\lambda_+
\end{aligned}
$$
이고, $\psi' = \lambda_+'/\lambda_+$가 진술의 식이다.

$\psi'$이 무한 번 미분가능한 것을 보자. $h$에서의 값이 $c\,(\sinh h)^i(\cosh h)^j\,r(h)^{-k}$ ($c \in \mathbb{R}$이고 $i$, $j$, $k$는 $0$ 이상인 정수)인 함수를 유한 개 더한 것 전체의 집합을 $\mathcal{B}$라 하자. $\sinh' = \cosh$, $\cosh' = \sinh$이고
$$
\begin{aligned}
(r^{-1})' &= -\frac{r'}{r^2} \\
&= -\exp(2\beta)\sinh h\cosh h\,r^{-3}
\end{aligned}
$$
이므로 [[derivative-rules|미분의 법칙]]의 (6)에 의해 $\mathcal{B}$의 원소는 미분가능하고 도함수도 $\mathcal{B}$의 원소이다. [[higher-derivative|고계 도함수]]의 (4)를 써서 $n$에 대한 귀납법으로 $\mathcal{B}$의 모든 원소가 $n$번 미분가능하다. $\psi' \in \mathcal{B}$이므로 $\psi'$은 무한 번 미분가능하고, 같은 (4)에 의해 $\psi$도 그렇다. 특히 $\psi'$은 연속이고, $\sinh 0 = 0$이므로 $\psi'(0) = 0$이다.
:::

## 예시와 반례

:::example[꼭짓점 셋인 원]
$N = 3$, $h = 0$이면 (1)은
$$
\begin{aligned}
Z^{\circ}_3 &= 8(\cosh\beta)^3 + 8(\sinh\beta)^3 \\
&= 2\exp(3\beta) + 6\exp(-\beta)
\end{aligned}
$$
입니다. 배열을 직접 세어도, 세 스핀이 모두 같은 배열 둘의 가중치가 $\exp(3\beta)$이고 나머지 여섯의 가중치가 $\exp(-\beta)$이므로 같은 수가 나옵니다.
:::

:::example[외부장이 없는 한 줄]
$h = 0$이면 $u$의 두 성분이 $1$이고 $Tu = 2\cosh\beta \cdot u$이므로 (2)에서 $Z^{-}_N = 2(2\cosh\beta)^{N-1}$입니다. $Z^{\circ}_N = (2\cosh\beta)^N + (2\sinh\beta)^N$과 다르지만, $N$으로 나눈 로그는 둘 다 $\ln(2\cosh\beta)$로 갑니다.
:::

:::counterexample[전이가 거의 일어난 것처럼 보이는 경우]
$\beta = 5$이면 $\psi'(0) = 0$이지만 $h = 0.001$에서 $\psi'(h)$는 이미 약 $0.999$입니다. $\exp(-2\beta)$가 매우 작아 $h = 0$ 근처에서 $\psi'$이 급하게 변하기 때문입니다. 그래도 (4)에 의해 $\psi'$은 연속이고, $h$를 더 줄이면 $0$으로 돌아옵니다. 수치만 보고 $h = 0$에서 끊긴다고 결론지으면 틀립니다.
:::

## 확인 질문

:::check[$\beta = 0$이면 (1)과 (3)은 무엇이 되는가?]
$r(h) = \sqrt{(\sinh h)^2 + 1} = \cosh h$이므로 $\lambda_+(h) = 2\cosh h$, $\lambda_-(h) = 0$입니다. $Z^{\circ}_N = (2\cosh h)^N$이고, 서로 독립인 스핀 $N$개의 분배함수입니다.
:::

:::check[$\beta < 0$이면 원에서 $N$이 홀수일 때와 짝수일 때 무엇이 다른가?]
$h = 0$이라 하면 $\lambda_-(0) = 2\sinh\beta < 0$이므로 $N$이 홀수이면 $Z^{\circ}_N < \lambda_+^N$, 짝수이면 $Z^{\circ}_N > \lambda_+^N$입니다. 홀수 개의 점을 원으로 이으면 이웃끼리 모두 어긋나게 놓을 수 없기 때문입니다. 그래도 $N$으로 나눈 로그의 극한은 같습니다.
:::
