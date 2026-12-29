---
title: 가우스 변환은 에르고딕
title_en: The Gauss Transformation Is Ergodic
aliases: [가우스 변환의 에르고딕성, 연분수 숫자의 에르고딕성, 가우스 확률의 준곱셈성, ergodicity of the Gauss map, ergodicity of the continued fraction transformation]
kind: theorem
field: dynamical-systems
msc: ["37A25", "11K50"]
level: undergrad
summary: "두 낱말을 이어 붙인 낱말의 가우스 확률이 두 낱말의 확률의 곱과 많아야 정해진 상수배만큼 다르다는 것을 증명한다. 그래서 충분히 멀리 떨어진 숫자들로 정해지는 두 사건의 상관이 아래에서 눌리고, 숫자 열의 이동 사상과 가우스 변환이 에르고딕이라는 결론이 나온다."
requires: [gauss-transformation, gauss-measure-on-digit-sequences, ergodicity-criterion-by-correlations, ergodic-map, probability-on-infinite-sequences, stationary-measure-on-sequences, measure-preserving-map, sum-of-nonnegative-terms-over-a-set, natural-logarithm]
proof: full
sources:
  - ref: sun-n-continued-fractions
    loc: "1절 Theorem 1.3 (p.2), 3절 Ergodicity of µN (p.4–5)"
    checked: original
    note: "출처의 N = 1 인 경우가 가우스 변환이다. 출처는 보렐 집합 전체에서 정한 확률의 에르고딕성을 르베그의 밀도 정리로 증명한다. 이 항목은 처음 몇 숫자로 정해지는 집합에서만 정한 확률을 다루고, (1)–(3)의 부등식과 상관의 아래 끝으로 하는 판정으로 증명한다. 이 증명은 이 사이트에서 썼다."
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: "1.4절 p.5–6, Table 1 (p.7), 2절의 끝 (p.9)"
    checked: original
    note: "p.9 가 가우스 변환이 에르고딕이라는 것을 증명 없이 적는다. 예시 '1 이 두 번 이어질 확률'의 두 확률은 Table 1 의 첫째, 둘째 줄과 같은 값이고, 숫자들이 독립이 아니라는 설명은 p.5–6 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자연수의 무한 열의 공간 $\mathbb{N}^{\mathbb{N}}$, 낱말과 이어 붙인 낱말 $uv$, $\mathbb{N}^n$, $[W]_n$, 기둥집합 $[u]$, 집합대수 $\mathcal{C}_{\mathbb{N}}$과 "앞 $n$자리로 정해진다"는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, 이동 사상 $\operatorname{shift}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다. 낱말의 구간의 길이 $L(u)$와 가우스 확률 $\gamma$는 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 것, 가우스 변환 $G : X \to X$와 집합대수 확률공간 $(X, \mathcal{A}_X, \gamma_X)$는 [[gauss-transformation|가우스 변환]]의 것이다. 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]]의 것, 에르고딕은 [[ergodic-map|에르고딕 보측변환]]의 것이다.

다음이 성립한다.

1. (이어 붙인 낱말의 길이) 모든 낱말 $u$, $v$에서
   $$
   \begin{aligned}
   \tfrac{1}{2}\,L(u)\,L(v) &\le L(uv) \\
   &\le 2\,L(u)\,L(v)
   \end{aligned}
   $$
   이다.
2. (이어 붙인 낱말의 확률) 모든 낱말 $u$, $v$에서
   $$
   \begin{aligned}
   &\frac{\ln 2}{4}\,\gamma([u])\,\gamma([v]) \\
   &\quad \le \gamma([uv]) \\
   &\quad \le (8 \ln 2)\,\gamma([u])\,\gamma([v])
   \end{aligned}
   $$
   이다.
3. (떨어진 두 사건) $n$이 $0$ 이상인 정수이고 $A$가 앞 $n$자리로 정해지는 집합이며 $B \in \mathcal{C}_{\mathbb{N}}$이라 하자. $n$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\frac{\ln 2}{4}\,\gamma(A)\,\gamma(B) \\
   &\quad \le \gamma\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr) \\
   &\quad \le (8 \ln 2)\,\gamma(A)\,\gamma(B)
   \end{aligned}
   $$
   이다.
4. (에르고딕) $\operatorname{shift}$는 $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$의 에르고딕 보측변환이고, 가우스 변환 $G$는 $(X, \mathcal{A}_X, \gamma_X)$의 에르고딕 보측변환이다.
:::

:::english
The space $\mathbb{N}^{\mathbb{N}}$ of infinite sequences of natural numbers, words and concatenated words $uv$, $\mathbb{N}^n$, $[W]_n$, the cylinder $[u]$, the set algebra $\mathcal{C}_{\mathbb{N}}$ and "determined by the first $n$ places" are those of probabilities on the space of infinite sequences, and the shift map $\operatorname{shift}$ is that of stationary probabilities on infinite sequences. The length $L(u)$ of the interval of a word and the Gauss probability $\gamma$ are those of the Gauss measure on digit sequences; the Gauss transformation $G : X \to X$ and the set algebra probability space $(X, \mathcal{A}_X, \gamma_X)$ are those of the Gauss transformation. Measure-preserving maps and $T^{-k}(A)$ are as in measure-preserving maps, and ergodic is as in ergodic maps.

The following hold.

1. (Length of a concatenated word) For all words $u$, $v$,
   $$
   \begin{aligned}
   \tfrac{1}{2}\,L(u)\,L(v) &\le L(uv) \\
   &\le 2\,L(u)\,L(v) .
   \end{aligned}
   $$
2. (Probability of a concatenated word) For all words $u$, $v$,
   $$
   \begin{aligned}
   &\frac{\ln 2}{4}\,\gamma([u])\,\gamma([v]) \\
   &\quad \le \gamma([uv]) \\
   &\quad \le (8 \ln 2)\,\gamma([u])\,\gamma([v]) .
   \end{aligned}
   $$
3. (Two separated events) Let $n \ge 0$ be an integer, let $A$ be a set determined by the first $n$ places and let $B \in \mathcal{C}_{\mathbb{N}}$. For every integer $k \ge n$,
   $$
   \begin{aligned}
   &\frac{\ln 2}{4}\,\gamma(A)\,\gamma(B) \\
   &\quad \le \gamma\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr) \\
   &\quad \le (8 \ln 2)\,\gamma(A)\,\gamma(B) .
   \end{aligned}
   $$
4. (Ergodicity) $\operatorname{shift}$ is an ergodic measure-preserving map of $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$, and the Gauss transformation $G$ is an ergodic measure-preserving map of $(X, \mathcal{A}_X, \gamma_X)$.
:::

## 직관

동전을 되풀이해 던질 때에는 앞의 결과가 뒤의 결과에 영향을 주지 않습니다. 연분수의 숫자는 그렇지 않습니다. 앞 숫자를 알면 다음 숫자의 확률이 조금 달라집니다. 그래서 두 낱말을 이어 붙인 낱말의 확률은 두 확률의 곱과 꼭 같지 않습니다. (2)는 그 차이가 정해진 상수배를 넘지 않는다고 말합니다. 낱말이 아무리 길어도, 숫자가 아무리 커도 상수는 같습니다.

상수가 낱말에 기대지 않는 까닭은 $h_u$라는 함수의 모양에 있습니다. $h_u$는 구간 $(0, 1)$을 $u$의 구간으로 옮기는데, 곳에 따라 늘이고 줄이는 비율이 많아야 네 배만큼 다릅니다. 그래서 작은 조각이 전체에서 차지하는 몫은 옮긴 뒤에도 거의 지켜집니다. $u$로 시작하는 수들 가운데 그 뒤가 $v$로 이어지는 수의 몫이, 전체에서 $v$로 시작하는 수의 몫과 비슷하다는 뜻입니다.

에르고딕이 되려면 어떤 사건도 이동 사상을 따라 영영 한쪽에 갇혀 있으면 안 됩니다. (3)은 어느 두 사건이든 충분히 멀리 떼어 놓으면 함께 일어날 확률이 확률의 곱의 정해진 몫보다 작아지지 않는다고 말합니다. 정확히 곱으로 다가간다는 것을 몰라도, 아래에서 이만큼 눌리면 에르고딕이라는 결론에는 충분합니다.

## 증명

:::idea
$L(uv)$와 $L(u)$를 $q_n(u)$, $q_{n-1}(u)$로 적은 식을 견주어 (1)을 얻고, 길이 확률과 가우스 확률의 비교로 (2)를 얻는다. 낱말마다 성립하는 (2)를 더하면 (3)이고, 상관의 아래 끝으로 하는 판정이 (4)를 준다.
:::

:::hint
$q = q_n(u)$, $q' = q_{n-1}(u)$이면 $0 \le q' \le q$이다. $L(uv)$의 분모의 두 인수는 모두 $q$ 이상 $q + q'$ 이하이다.
:::

:::hint
$k \ge n$이면 $A$는 앞 $k$자리로도 정해진다. 그러면 $A \cap \operatorname{shift}^{-k}(B)$는 $A$의 낱말 뒤에 $B$의 낱말을 이은 낱말들로 정해진다.
:::

:::proof
**(1)** $u$의 길이를 $n$이라 하고 $q = q_n(u)$, $q' = q_{n-1}(u)$로 두자. $q \ge 1$이고 $q' \ge 0$이다. 숫자 열 위의 가우스 확률의 (1)의 (iv)에 의해 $\frac{1}{q(q + q')} = L(u) \ge \frac{1}{2q^2}$이므로 $q + q' \le 2q$이다. 같은 항목의 (1)의 (v)에 의해
$$
L(uv) = \frac{L(v)}{(q + q'\alpha_v)(q + q'\beta_v)}
$$
이고, (1)의 (iii)에 의해 $0 \le \alpha_v < \beta_v \le 1$이므로 분모의 두 인수는 $q$ 이상 $q + q'$ 이하이다. 따라서
$$
\begin{aligned}
L(uv) &\ge \frac{L(v)}{(q + q')^2} \\
&= \frac{q}{q + q'}\,L(u)\,L(v) \\
&\ge \tfrac{1}{2}\,L(u)\,L(v)
\end{aligned}
$$
이고
$$
\begin{aligned}
L(uv) &\le \frac{L(v)}{q^2} \\
&= \frac{q + q'}{q}\,L(u)\,L(v) \\
&\le 2\,L(u)\,L(v)
\end{aligned}
$$
이다.

**(2)** 숫자 열 위의 가우스 확률의 (2)의 (ii)와 (4)의 (ii)에 의해 모든 낱말 $w$에서
$$
\begin{aligned}
(\ln 2)\,\gamma([w]) &\le L(w) \\
&\le (2 \ln 2)\,\gamma([w])
\end{aligned}
$$
이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 > 0$이다. 이것과 (1)에서
$$
\begin{aligned}
\gamma([uv]) &\ge \frac{L(uv)}{2 \ln 2} \ge \frac{L(u)\,L(v)}{4 \ln 2} \\
&\ge \frac{(\ln 2)^2}{4 \ln 2}\,\gamma([u])\,\gamma([v]) \\
&= \frac{\ln 2}{4}\,\gamma([u])\,\gamma([v])
\end{aligned}
$$
이고
$$
\begin{aligned}
\gamma([uv]) &\le \frac{L(uv)}{\ln 2} \le \frac{2\,L(u)\,L(v)}{\ln 2} \\
&\le \frac{2\,(2 \ln 2)^2}{\ln 2}\,\gamma([u])\,\gamma([v]) \\
&= (8 \ln 2)\,\gamma([u])\,\gamma([v])
\end{aligned}
$$
이다.

**(3)** $k \ge n$이므로 무한 열의 공간 위의 확률의 (1)의 (i), (ii)에 의해 $A = [W]_k$인 $W \subseteq \mathbb{N}^k$이 있다. $B = [V]_m$인 $m \ge 0$과 $V \subseteq \mathbb{N}^m$을 잡고
$$
Z = \{uv : u \in W,\ v \in V\} \subseteq \mathbb{N}^{k+m}
$$
으로 두자. 무한 열 위의 정상인 확률과 시프트의 (1)의 (ii)에 의해 열 $x$가 $\operatorname{shift}^{-k}(B)$의 원소인 것은 정확히 $(x_{k+1}, \dots, x_{k+m}) \in V$일 때이다. 그래서 $A \cap \operatorname{shift}^{-k}(B) = [Z]_{k+m}$이다.

$(u, v)$에 $uv$를 대응시키는 함수는 $W \times V$에서 $Z$로의 전단사이다. 앞 $k$글자가 $u$이고 나머지가 $v$이기 때문이다. 무한 열의 공간 위의 확률의 (2)의 (ii)와 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (7), (9)에 의해
$$
\begin{aligned}
&\gamma\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr) \\
&\quad = \sum_{w \in Z} \gamma([w]) \\
&\quad = \sum_{u \in W} \sum_{v \in V} \gamma([uv])
\end{aligned}
$$
이다. (2)와 같은 항목의 (3), (4)에 의해 오른쪽은
$$
\begin{aligned}
&\frac{\ln 2}{4} \sum_{u \in W} \gamma([u]) \sum_{v \in V} \gamma([v]) \\
&\quad = \frac{\ln 2}{4}\,\gamma(A)\,\gamma(B)
\end{aligned}
$$
이상이고, 같은 방법으로 $(8 \ln 2)\,\gamma(A)\,\gamma(B)$ 이하이다.

**(4)** 숫자 열 위의 가우스 확률의 (3)의 (ii)에 의해 $\operatorname{shift}$는 $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$의 보측변환이다. $A, B \in \mathcal{C}_{\mathbb{N}}$이라 하고 $A$가 앞 $n$자리로 정해지는 자연수 $n$을 잡자. (3)에 의해 $n$ 이상인 모든 자연수 $k$에서
$$
\begin{aligned}
&\gamma\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr) \\
&\quad \ge \frac{\ln 2}{4}\,\gamma(A)\,\gamma(B)
\end{aligned}
$$
이고 $\frac{\ln 2}{4} > 0$이다. [[ergodicity-criterion-by-correlations|상관의 아래 끝으로 하는 에르고딕 판정]]의 (3)을 집합들의 모임을 $\mathcal{C}_{\mathbb{N}}$ 전체로 잡아 쓰면 $\operatorname{shift}$는 에르고딕이다.

가우스 변환의 (3)의 (ii)에 의해 $G$는 $(X, \mathcal{A}_X, \gamma_X)$의 보측변환이다. $\mathcal{A}_X$의 두 원소를 $\theta(A)$, $\theta(B)$($A, B \in \mathcal{C}_{\mathbb{N}}$)로 쓰자. 여기서 $\theta : \mathbb{N}^{\mathbb{N}} \to X$는 그 항목의 전단사이다. 그 항목의 (1)의 (ii)에 의해 $0$ 이상인 모든 정수 $k$와 모든 $a \in \mathbb{N}^{\mathbb{N}}$에서 $G^k(\theta(a)) = \theta(\operatorname{shift}^k(a))$이고 $\theta$는 단사이므로, $G^k(\theta(a)) \in \theta(B)$인 것은 정확히 $\operatorname{shift}^k(a) \in B$일 때이다. 따라서
$$
\begin{aligned}
&\theta(A) \cap G^{-k}(\theta(B)) \\
&\quad = \theta\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr)
\end{aligned}
$$
이고, $\gamma_X$의 정의에 의해 두 상관
$$
\begin{gathered}
\gamma_X\bigl(\theta(A) \cap G^{-k}(\theta(B))\bigr), \\
\gamma\bigl(A \cap \operatorname{shift}^{-k}(B)\bigr)
\end{gathered}
$$
은 같은 수이다. $\operatorname{shift}$가 에르고딕이므로 이 수의 처음 $n$개($0 \le k \le n - 1$)의 평균은 $\gamma(A)\,\gamma(B) = \gamma_X(\theta(A))\,\gamma_X(\theta(B))$로 수렴한다. 곧 $G$는 에르고딕이다.
:::

## 예시와 반례

:::example[1 이 두 번 이어질 확률]
$u = v = 1$이면 [[gauss-measure-on-digit-sequences|숫자 열 위의 가우스 확률]]의 (2)의 (iii)에 의해 $\gamma([1]) = \frac{\ln(4/3)}{\ln 2}$, 약 $0.41504$입니다. 낱말 $11$의 구간은 두 끝이 $\frac{1}{2}$과 $\frac{2}{3}$이므로 $\gamma([11]) = \frac{\ln(10/9)}{\ln 2}$, 약 $0.15200$입니다. 곱 $\gamma([1])^2$은 약 $0.17226$입니다.

두 수의 비는 약 $0.882$이고 (2)의 두 상수 $\frac{\ln 2}{4}$(약 $0.173$)과 $8 \ln 2$(약 $5.55$) 사이에 있습니다. 비가 $1$이 아니므로 첫 숫자와 둘째 숫자는 독립이 아닙니다. $1$ 다음에는 $1$이 조금 덜 나옵니다.
:::

:::counterexample[이동 사상이 에르고딕인 확률은 가우스 확률뿐이라는 추측]
에르고딕은 변환만의 성질이 아니라 변환과 확률의 짝의 성질입니다. 글자가 모두 $1$인 낱말에서 $1$, 다른 낱말에서 $0$인 함수는 일관되고 정상입니다. 이 함수가 정하는 확률에서는 모든 $A \in \mathcal{C}_{\mathbb{N}}$의 확률이 $0$이거나 $1$이므로, [[ergodic-map|에르고딕 보측변환]]의 (5)에 의해 이동 사상은 이 확률에 대해서도 에르고딕입니다.

이 확률은 열 $1, 1, 1, \dots$ 하나에 모여 있습니다. 여기서 "거의 모든 열"은 이 열 하나를 살피는 말이 되고, $1$의 빈도는 $1$입니다. 같은 이동 사상의 에르고딕성도 어느 확률로 말하느냐에 따라 전혀 다른 이야기를 합니다. 실수의 영집합과 맞는 것은 가우스 확률 쪽입니다.
:::

## 확인 질문

:::check[(3)에서 $k \ge n$이라는 조건을 빼도 될까?]
안 됩니다. $A = [1]$, $B = [2]$, $k = 0$이면 $n = 1$이고 $A \cap B = \emptyset$입니다. 왼쪽 끝 $\frac{\ln 2}{4}\gamma([1])\gamma([2])$는 양수이므로 부등식이 깨집니다. $A$를 정하는 자리와 $\operatorname{shift}^{-k}(B)$를 정하는 자리가 겹치지 않아야 합니다.
:::

:::check[(4)의 증명은 (3)의 두 부등식 가운데 어느 것을 쓸까?]
왼쪽 부등식만 씁니다. 두 사건이 함께 일어날 확률이 너무 작아지지 않는다는 것이 핵심입니다. 오른쪽 부등식은 이 증명에 들어가지 않습니다.
:::
