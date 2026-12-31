---
title: 계산으로 구별되지 않음
title_en: Computational Indistinguishability
aliases: [계산적 구별 불가능성, 판별자의 이점, 구별되지 않는 두 분포, 혼성 논법, 하이브리드 논법, computational indistinguishability, distinguishing advantage, hybrid argument]
kind: definition
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 크기가 s 이하인 어떤 회로로도 확률의 차가 ε 을 넘지 않는 두 무작위 단어, 또는 두 응답자를 계산으로 구별되지 않는다고 정의한다. 이 관계를 이어 가면 ε 이 더해지고, 함수를 씌우면 그 함수의 크기만큼 s 가 준다. 서로 독립인 조각을 하나씩 바꾸는 혼성 논법에서는 조언이 공짜인 덕분에 s 가 줄지 않는다.
requires: [adversary-with-queries, boolean-circuit, statistical-distance, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, product-probability-space, sum-over-a-finite-set, triangle-inequality, order-properties-of-reals]
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Prelude: Computational Indistinguishability, lec_02_computational-security.md:413 (#compindef), 425 (#compindex), 542 (#triangleeqthm), 568 (#compindrepthm), 621 (#hybridrem)"
    checked: original
    note: "연산의 횟수가 T 이하인 함수로 정의하고, (1)의 삼각부등식, (4)의 되풀이, (5)의 맞히기 꼴을 이 순서와 다르게 다룬다. 출처는 되풀이할 때 고정한 단어를 넣는 데 드는 연산을 셈해 T 에서 10ℓn 을 빼지만, 이 항목은 고정한 단어를 조언에 두므로 크기가 줄지 않는다. 출처의 되풀이는 모든 조각의 길이와 ε 이 같은 경우이다."
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 4, p. 9; Lemma 13, p. 13 과 그 증명, p. 14; 13.3절의 2번, p. 87–88"
    checked: original
    note: "Definition 4 는 두 암호문의 분포에 대해 같은 부등식을 정의로 쓴다. Lemma 13 의 증명은 암호문을 하나씩 바꾸는 혼성 논법이며, 고정한 메시지를 회로에 넣는 크기를 따로 센다. 13.3절은 (5)의 맞히기 꼴이 Definition 4 의 부등식과 같다는 것과, 절댓값을 없애는 데 복잡도가 1 든다는 것을 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
수, 유한 확률공간, 응답자, 공격자와 그 크기, 판별자, 중계자, 대화 기록의 확률 $p_{\mathcal{R}}$은 [[adversary-with-queries|공격자와 응답자]]의 것이다. 유한 확률공간에서 $\{0, 1\}^n$으로 가는 함수를 길이 $n$인 **무작위 단어**라 한다. 서로 독립은 [[independent-random-variables|독립인 확률변수]], 같은 분포는 [[random-variable-and-its-distribution|확률변수와 그 분포]], 통계적 거리 $\operatorname{sd}$는 [[statistical-distance|통계적 거리]]의 것이다. $n \ge 1$, $s$, $q$는 수이고 $\varepsilon \ge 0$은 실수이다. 여러 확률공간의 확률을 모두 $P$로 쓴다.

**두 무작위 단어.** $X$, $Y$를 길이 $n$인 무작위 단어라 하자. 표본공간은 서로 달라도 된다. 판별자 $D$에 대하여
$$
|P(D(X) = 1) - P(D(Y) = 1)|
$$
을 $X$와 $Y$를 구별하는 $D$의 **이점**(advantage)이라 한다. $X$와 $Y$가 **$(s, \varepsilon)$-구별되지 않는다**(computationally indistinguishable)는 것은 정확히 크기가 $s$ 이하인 모든 판별자 $D : \{0, 1\}^n \to \{0, 1\}$의 이점이 $\varepsilon$ 이하일 때이고, 이것을 $X \approx_{s,\varepsilon} Y$로 쓴다.

**두 응답자.** $\mathcal{R}$, $\mathcal{R}'$을 꼴이 같고 질문을 $q$번 이상 받는 응답자라 하자. 출력의 길이가 $1$인 공격자 $\mathcal{A}$에 대하여
$$
|P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}'} = 1)|
$$
을 $\mathcal{R}$와 $\mathcal{R}'$을 구별하는 $\mathcal{A}$의 **이점**이라 한다. $\mathcal{R}$와 $\mathcal{R}'$이 **$(s, q, \varepsilon)$-구별되지 않는다**는 것은 정확히 크기가 $s$ 이하이고 질문을 $q$번 이하로 하며 출력의 길이가 $1$인 모든 공격자의 이점이 $\varepsilon$ 이하일 때이고, 이것을 $\mathcal{R} \approx_{s,q,\varepsilon} \mathcal{R}'$으로 쓴다. 무작위 단어 $X$, $Y$를 여는 단어로 내기만 하는 응답자로 보면, $X \approx_{s,\varepsilon} Y$는 $q = 0$인 경우이다.

다음이 성립한다. $X$, $Y$, $Z$는 길이 $n$인 무작위 단어이고, $\mathcal{R}$, $\mathcal{R}'$, $\mathcal{R}''$은 꼴이 같고 질문을 $q$번 이상 받는 응답자이다.

1. (이어 가기) $X \approx_{s,0} X$이고, $X \approx_{s,\varepsilon} Y$이면 $Y \approx_{s,\varepsilon} X$이다. $X \approx_{s,\varepsilon} Y$이고 $Y \approx_{s,\varepsilon'} Z$이면 $X \approx_{s,\varepsilon+\varepsilon'} Z$이다. $X \approx_{s,\varepsilon} Y$이고 $s' \le s$, $\varepsilon' \ge \varepsilon$이면 $X \approx_{s',\varepsilon'} Y$이다. 응답자와 $\approx_{s,q,\varepsilon}$에 대해서도 같고, 이때 $q$를 더 작은 수로 바꾸어도 된다.
2. (함수와 중계자)
   - (i) $f : \{0, 1\}^n \to \{0, 1\}^{n'}$이 크기가 $r$ 이하인 회로로 계산되고 $X \approx_{s+r,\varepsilon} Y$이면 $f(X) \approx_{s,\varepsilon} f(Y)$이다.
   - (ii) 꼴이 $\mathcal{R}$와 맞는 중계자 $\mathcal{S}$가 질문을 $q$번 받아 모두 $k$번 묻고 출력을 고치지 않으며 크기가 $T$ 이하라 하자. $\mathcal{R}$, $\mathcal{R}'$이 질문을 $k$번 이상 받고 $\mathcal{R} \approx_{s+T,k,\varepsilon} \mathcal{R}'$이면 $\mathcal{S}^{\mathcal{R}} \approx_{s,q,\varepsilon} \mathcal{S}^{\mathcal{R}'}$이다.
   - (iii) $(\Theta, \mu)$가 유한 확률공간이고 $\theta \in \Theta$마다 (i)의 $f_\theta$나 (ii)의 $\mathcal{S}_\theta$가 정해져 있어도($n'$과 구간마다의 질문의 횟수는 $\theta$와 관계없이 같다고 한다) 결론이 성립한다. 이때 $f(X)$, $\mathcal{S}^{\mathcal{R}}$는 $(\omega, \theta)$의 확률 질량이 $m(\omega)\mu(\theta)$인 $\Omega \times \Theta$ 위에서 $\theta$에 따라 $f_\theta$, $\mathcal{S}_\theta$를 쓰는 것이고, $f(Y)$, $\mathcal{S}^{\mathcal{R}'}$도 같은 방법으로 정한다.
3. (통계적 거리)
   - (i) $\operatorname{sd}(X, Y) \le \varepsilon$이면 모든 $s$에서 $X \approx_{s,\varepsilon} Y$이다.
   - (ii) $s \ge 5 \cdot 2^n - 4$이고 $X \approx_{s,\varepsilon} Y$이면 $\operatorname{sd}(X, Y) \le \varepsilon$이다.
   - (iii) 길이가 맞는 모든 $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$에서 $p_{\mathcal{R}}(\tau) = p_{\mathcal{R}'}(\tau)$이면 모든 $s$에서 $\mathcal{R} \approx_{s,q,0} \mathcal{R}'$이다.
4. (혼성 논법) $t \ge 1$이고 $1 \le i \le t$에서 $X_i$, $Y_i$가 길이 $n_i \ge 1$인 무작위 단어이며 $X_i \approx_{s,\varepsilon_i} Y_i$라 하자. $X_1, \dots, X_t$가 한 확률공간 위에서 서로 독립이고 $Y_1, \dots, Y_t$도 그러하면
   $$
   \begin{aligned}
   &X_1 X_2 \cdots X_t \\
   &\quad \approx_{s,\, \varepsilon_1 + \cdots + \varepsilon_t} Y_1 Y_2 \cdots Y_t
   \end{aligned}
   $$
   이다. 크기 $s$는 줄지 않는다.
5. (맞히기 꼴) $b$를 $\{0, 1\}$에서 균등하게 뽑고, 이와 독립으로 $b = 0$이면 $X$를, $b = 1$이면 $Y$를 뽑아 판별자 $D$에게 준다. $D$의 출력이 $b$일 확률은
   $$
   \begin{aligned}
   &\tfrac{1}{2} + \tfrac{1}{2}\bigl(P(D(Y) = 1) \\
   &\qquad - P(D(X) = 1)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $X \approx_{s,\varepsilon} Y$인 것은 정확히, 크기가 $s$ 이하인 모든 $D$에서 이 확률과 $1/2$의 차의 절댓값이 $\varepsilon/2$ 이하일 때이다. 또 크기가 $s + 1$ 이하인 모든 $D$에서 이 확률이 $1/2 + \varepsilon/2$ 이하이면 $X \approx_{s,\varepsilon} Y$이다. $X$, $Y$, $D$를 $\mathcal{R}$, $\mathcal{R}'$과 질문을 $q$번 이하로 하는 공격자로 바꾸어도 같다.
6. (독립인 단어 덧붙이기) $V$, $V'$이 분포가 같고 길이가 $1$ 이상인 무작위 단어이며, $V$는 $X$와 독립, $V'$은 $Y$와 독립이라 하자. $X \approx_{s,\varepsilon} Y$이면 $XV \approx_{s,\varepsilon} YV'$이다.
:::

:::english
Numbers, finite probability spaces, responders, adversaries and their size, distinguishers, intermediaries, and the transcript probability $p_{\mathcal{R}}$ are as in the entry on adversaries with queries. A function from a finite probability space to $\{0, 1\}^n$ is called a **random word** of length $n$. Mutual independence, identical distribution, and the statistical distance $\operatorname{sd}$ are as in the corresponding entries. Here $n \ge 1$, $s$, $q$ are numbers and $\varepsilon \ge 0$ is real. The probabilities of the various spaces are all written $P$.

**Two random words.** Let $X$, $Y$ be random words of length $n$; their sample spaces may differ. For a distinguisher $D$,
$$
|P(D(X) = 1) - P(D(Y) = 1)|
$$
is called the **advantage** of $D$ in distinguishing $X$ and $Y$. We say that $X$ and $Y$ are **$(s, \varepsilon)$-computationally indistinguishable**, written $X \approx_{s,\varepsilon} Y$, if and only if every distinguisher $D : \{0, 1\}^n \to \{0, 1\}$ of size at most $s$ has advantage at most $\varepsilon$.

**Two responders.** Let $\mathcal{R}$, $\mathcal{R}'$ be responders of the same format accepting at least $q$ queries. For an adversary $\mathcal{A}$ with output length $1$,
$$
|P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}'} = 1)|
$$
is called the **advantage** of $\mathcal{A}$ in distinguishing $\mathcal{R}$ and $\mathcal{R}'$. We say that $\mathcal{R}$ and $\mathcal{R}'$ are **$(s, q, \varepsilon)$-indistinguishable**, written $\mathcal{R} \approx_{s,q,\varepsilon} \mathcal{R}'$, if and only if every adversary of size at most $s$, making at most $q$ queries, with output length $1$, has advantage at most $\varepsilon$. Regarding random words $X$, $Y$ as responders which only announce them as opening words, $X \approx_{s,\varepsilon} Y$ is the case $q = 0$.

The following hold. Here $X$, $Y$, $Z$ are random words of length $n$, and $\mathcal{R}$, $\mathcal{R}'$, $\mathcal{R}''$ are responders of the same format accepting at least $q$ queries.

1. (Chaining) $X \approx_{s,0} X$, and $X \approx_{s,\varepsilon} Y$ implies $Y \approx_{s,\varepsilon} X$. If $X \approx_{s,\varepsilon} Y$ and $Y \approx_{s,\varepsilon'} Z$, then $X \approx_{s,\varepsilon+\varepsilon'} Z$. If $X \approx_{s,\varepsilon} Y$ and $s' \le s$, $\varepsilon' \ge \varepsilon$, then $X \approx_{s',\varepsilon'} Y$. The same holds for responders and $\approx_{s,q,\varepsilon}$, where $q$ may also be replaced by a smaller number.
2. (Functions and intermediaries)
   - (i) If $f : \{0, 1\}^n \to \{0, 1\}^{n'}$ is computed by a circuit of size at most $r$ and $X \approx_{s+r,\varepsilon} Y$, then $f(X) \approx_{s,\varepsilon} f(Y)$.
   - (ii) Let $\mathcal{S}$ be an intermediary fitting the format of $\mathcal{R}$, accepting $q$ queries, making $k$ queries in all, not modifying the output, of size at most $T$. If $\mathcal{R}$, $\mathcal{R}'$ accept at least $k$ queries and $\mathcal{R} \approx_{s+T,k,\varepsilon} \mathcal{R}'$, then $\mathcal{S}^{\mathcal{R}} \approx_{s,q,\varepsilon} \mathcal{S}^{\mathcal{R}'}$.
   - (iii) The conclusions remain true if $(\Theta, \mu)$ is a finite probability space and for each $\theta \in \Theta$ a function $f_\theta$ as in (i) or an intermediary $\mathcal{S}_\theta$ as in (ii) is given ($n'$ and the number of queries in each stage being independent of $\theta$). Here $f(X)$ and $\mathcal{S}^{\mathcal{R}}$ live on $\Omega \times \Theta$, where $(\omega, \theta)$ has probability mass $m(\omega)\mu(\theta)$, and use $f_\theta$, $\mathcal{S}_\theta$ according to $\theta$; $f(Y)$ and $\mathcal{S}^{\mathcal{R}'}$ are defined in the same way.
3. (Statistical distance)
   - (i) If $\operatorname{sd}(X, Y) \le \varepsilon$, then $X \approx_{s,\varepsilon} Y$ for all $s$.
   - (ii) If $s \ge 5 \cdot 2^n - 4$ and $X \approx_{s,\varepsilon} Y$, then $\operatorname{sd}(X, Y) \le \varepsilon$.
   - (iii) If $p_{\mathcal{R}}(\tau) = p_{\mathcal{R}'}(\tau)$ for all $\tau = (y_0, x_1, y_1, \dots, x_q, y_q)$ of the appropriate lengths, then $\mathcal{R} \approx_{s,q,0} \mathcal{R}'$ for all $s$.
4. (Hybrid argument) Let $t \ge 1$ and, for $1 \le i \le t$, let $X_i$, $Y_i$ be random words of length $n_i \ge 1$ with $X_i \approx_{s,\varepsilon_i} Y_i$. If $X_1, \dots, X_t$ are mutually independent on one probability space, and so are $Y_1, \dots, Y_t$, then
   $$
   \begin{aligned}
   &X_1 X_2 \cdots X_t \\
   &\quad \approx_{s,\, \varepsilon_1 + \cdots + \varepsilon_t} Y_1 Y_2 \cdots Y_t.
   \end{aligned}
   $$
   The size $s$ does not decrease.
5. (Guessing form) Draw $b$ uniformly from $\{0, 1\}$ and, independently of it, give a distinguisher $D$ a sample of $X$ if $b = 0$ and of $Y$ if $b = 1$. The probability that $D$ outputs $b$ is
   $$
   \begin{aligned}
   &\tfrac{1}{2} + \tfrac{1}{2}\bigl(P(D(Y) = 1) \\
   &\qquad - P(D(X) = 1)\bigr).
   \end{aligned}
   $$
   Hence $X \approx_{s,\varepsilon} Y$ if and only if for every $D$ of size at most $s$ this probability differs from $1/2$ by at most $\varepsilon/2$ in absolute value. Moreover, if this probability is at most $1/2 + \varepsilon/2$ for every $D$ of size at most $s + 1$, then $X \approx_{s,\varepsilon} Y$. The same holds with $X$, $Y$, $D$ replaced by $\mathcal{R}$, $\mathcal{R}'$ and adversaries making at most $q$ queries.
6. (Appending an independent word) Let $V$, $V'$ be identically distributed random words of length at least $1$, with $V$ independent of $X$ and $V'$ independent of $Y$. If $X \approx_{s,\varepsilon} Y$, then $XV \approx_{s,\varepsilon} YV'$.
:::

## 직관

위조지폐를 가려내는 기계를 떠올려 봅시다. 기계는 지폐 한 장을 보고 "진짜"나 "가짜"라고 말합니다. 진짜를 넣었을 때와 가짜를 넣었을 때 "가짜"라고 말하는 비율이 거의 같다면 그 기계는 쓸모가 없습니다. 이 비율의 차가 이점입니다. 정한 예산으로 만들 수 있는 기계가 모두 쓸모없다면, 그 예산을 가진 사람에게는 두 지폐가 같은 것이나 다름없습니다. 예산이 $s$이고 봐주는 오차가 $\varepsilon$입니다.

두 지폐가 정말로 같다는 말은 아닙니다. [[statistical-distance|통계적 거리]]는 예산이 없을 때의 가장 좋은 기계로 두 분포를 견줍니다. (3)에 의하면 통계적 거리가 작으면 어떤 예산에서도 구별되지 않고, 예산이 $5 \cdot 2^n - 4$를 넘으면 두 개념이 같아집니다. 새로운 일은 그 사이에서 일어납니다. 통계적 거리는 크지만 작은 회로로는 그 차이를 볼 수 없는 두 분포가 있습니다. 아래 첫 예시가 그런 짝입니다.

$s = 0$이어도 아무것도 못 하는 것은 아닙니다. 게이트가 없는 판별자는 단어의 글자 하나를 그대로 내거나 조언의 글자를 냅니다. 그래서 $X \approx_{0,\varepsilon} Y$는 자리마다 $1$이 나올 확률의 차가 $\varepsilon$ 이하라는 뜻입니다.

(4)의 증명은 이 강의에서 되풀이해 나옵니다. $X_1 \cdots X_t$에서 $Y_1 \cdots Y_t$로 한 번에 건너뛰지 않고, 앞에서부터 한 조각씩 바꾸어 중간 단계를 만듭니다. 이웃한 두 단계는 조각 하나만 다릅니다. 이웃을 구별하는 판별자가 있으면, 나머지 조각을 적당한 단어로 고정해 그 한 조각을 구별하는 판별자로 만듭니다. 고정한 단어는 조언이므로 게이트가 들지 않습니다.

(5)는 같은 말을 맞히기 놀이로 바꾼 것입니다. 동전으로 둘 중 하나를 골라 보여 주고 어느 쪽인지 맞히게 합니다. 아무것도 보지 않아도 절반은 맞히므로, 이점은 절반을 넘는 몫의 두 배입니다.

## 성질의 증명

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ"를 붙여 인용한다. 무작위 단어를 여는 단어로 내는 응답자로 보면 $X \approx_{s,\varepsilon} Y$는 $q = 0$인 경우이므로, (1), (5)와 (2)의 (ii)는 응답자에 대해서만 보인다.

**(1)** 처음 두 주장은 이점의 정의에서 바로 나온다. $\mathcal{A}$가 크기가 $s$ 이하이고 질문을 $q$번 이하로 하면 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
&|P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}''} = 1)| \\
&\le |P(\mathcal{A}^{\mathcal{R}} = 1) - P(\mathcal{A}^{\mathcal{R}'} = 1)| \\
&\quad + |P(\mathcal{A}^{\mathcal{R}'} = 1) - P(\mathcal{A}^{\mathcal{R}''} = 1)|
\end{aligned}
$$
이므로 셋째 주장이 나온다. $s$나 $q$를 줄이면 살펴볼 공격자가 줄고 $\varepsilon$을 늘리면 조건이 약해지므로 마지막 주장도 성립한다.

**(2)** (ii) $\mathcal{A}$를 크기가 $s$ 이하이고 질문을 $q$번 이하로 하는 출력의 길이가 $1$인 공격자라 하자. AQ (6)에 의해 질문을 꼭 $q$번 한다고 해도 출력은 바뀌지 않는다. AQ (2)에 의해 크기가 $s + T$ 이하이고 질문을 $k$번 하는 공격자 $\mathcal{B}$가 있어, 모든 결과에서 $\mathcal{B}^{\mathcal{R}} = \mathcal{A}^{\mathcal{S}^{\mathcal{R}}}$이고 $\mathcal{B}^{\mathcal{R}'} = \mathcal{A}^{\mathcal{S}^{\mathcal{R}'}}$이다. 따라서 $\mathcal{S}^{\mathcal{R}}$와 $\mathcal{S}^{\mathcal{R}'}$을 구별하는 $\mathcal{A}$의 이점은 $\mathcal{R}$와 $\mathcal{R}'$을 구별하는 $\mathcal{B}$의 이점과 같고, 이것은 $\varepsilon$ 이하이다.

(i) $q = k = 0$이고 구간 $0$에서 $f$를 계산하는 회로를 쓰는 중계자에 (ii)를 쓴 것이다.

(iii) $\theta$마다 (i)이나 (ii)의 증명에 의해 그 $\theta$를 고정했을 때의 두 확률의 차 $d(\theta)$는 $|d(\theta)| \le \varepsilon$을 만족한다. $\Omega \times \Theta$ 위의 두 확률의 차는 $\sum_{\theta} \mu(\theta)d(\theta)$이고 그 절댓값은 $\sum_\theta \mu(\theta)\varepsilon = \varepsilon$ 이하이다.

**(3)** (i) $A = \{x \in \{0, 1\}^n : D(x) = 1\}$이면 $D$의 이점은 $|P(X \in A) - P(Y \in A)|$이고, [[statistical-distance|통계적 거리]]의 (1)에 의해 $\operatorname{sd}(X, Y)$ 이하이다.

(ii) 같은 (1)에 의해 $|P(X \in A) - P(Y \in A)| = \operatorname{sd}(X, Y)$인 $A \subseteq \{0, 1\}^n$이 있다. $x \in A$이면 $1$, 아니면 $0$인 함수는 AQ (5)의 (i)에 의해 크기가 $5 \cdot 2^n - 4$인 회로로 계산되고, AQ (3)에 의해 크기가 그만큼인 판별자이다. 그 이점은 $\operatorname{sd}(X, Y)$이고, $s$가 이 크기 이상이므로 $\varepsilon$ 이하이다.

(iii) AQ (8)에 의해 질문을 $q$번 이하로 하는 모든 공격자의 출력이 두 응답자에서 같은 분포를 갖는다.

**(4)** $\varepsilon_i$의 합을 다루기 위해 중간 단계를 만든다. $X_1, \dots, X_t, Y_1, \dots, Y_t$의 분포 $2t$개의 [[product-probability-space|곱 확률공간]]에서는 이 분포들을 갖는 $2t$개의 좌표 함수가 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 서로 독립이다. 이것을 $X_1', \dots, X_t', Y_1', \dots, Y_t'$으로 쓰고 $0 \le i \le t$에서
$$
\begin{aligned}
H_i = {}&Y_1' \cdots Y_i' \\
&X_{i+1}' \cdots X_t'
\end{aligned}
$$
로 둔다. 서로 독립인 함수들의 결합분포는 분포의 곱이므로 $H_0$은 $X_1 \cdots X_t$와, $H_t$는 $Y_1 \cdots Y_t$와 같은 분포를 갖는다.

$D$를 크기가 $s$ 이하인 판별자, $1 \le i \le t$라 하자. $H_{i-1}$과 $H_i$는 $i$번째 조각이 $X_i'$인지 $Y_i'$인지만 다르다. 나머지 $t - 1$개의 조각에 단어들의 열 $v$를 넣고 $i$번째 조각을 입력 $u$로 하는 함수를 $D_v(u)$라 하자. $D$의 조언에 $v$를 더해 적고, 회로가 읽는 입력의 번호만 바꾸면 $D_v$는 크기가 $s$ 이하인 판별자이다. 나머지 조각이 $v$일 확률을 $\pi(v)$라 하면, 나머지 조각들은 $X_i'$과도 $Y_i'$과도 독립이므로
$$
\begin{aligned}
&P(D(H_{i-1}) = 1) - P(D(H_i) = 1) \\
&= \sum_v \pi(v)\bigl(P(D_v(X_i) = 1) \\
&\qquad\qquad - P(D_v(Y_i) = 1)\bigr)
\end{aligned}
$$
이다. 괄호 안의 절댓값이 $\varepsilon_i$ 이하이고 $\sum_v \pi(v) = 1$이므로 왼쪽의 절댓값은 $\varepsilon_i$ 이하이다. 곧 $H_{i-1} \approx_{s,\varepsilon_i} H_i$이다. (1)을 $i = 1, \dots, t$에서 이어 쓰면 $H_0 \approx_{s,\varepsilon_1 + \cdots + \varepsilon_t} H_t$이다. 이점은 분포만으로 정해지므로 결론을 얻는다.

**(5)** $\alpha = P(\mathcal{A}^{\mathcal{R}} = 1)$, $\beta = P(\mathcal{A}^{\mathcal{R}'} = 1)$이라 하자. $b = 0$이고 출력이 $0$일 확률은 $\frac{1}{2}(1 - \alpha)$, $b = 1$이고 출력이 $1$일 확률은 $\frac{1}{2}\beta$이므로 맞힐 확률은 $\frac{1}{2} + \frac{1}{2}(\beta - \alpha)$이다. 이 값과 $\frac{1}{2}$의 차의 절댓값은 $\frac{1}{2}|\beta - \alpha|$이므로 둘째 주장이 나온다. 셋째 주장의 가정에서는 $\mathcal{A}$의 크기가 $s$ 이하이면 $\beta - \alpha \le \varepsilon$이다. $\mathcal{A}$의 출력에 NOT 게이트 하나를 붙인 공격자는 크기가 $s + 1$ 이하이고 출력이 $1$일 확률이 $1 - \alpha$, $1 - \beta$이므로 $\alpha - \beta \le \varepsilon$이다.

**(6)** $V$와 $V'$의 분포가 같으므로 모든 판별자의 이점이 $0$이고 $V \approx_{s,0} V'$이다. (4)를 $t = 2$에서 쓴다.
:::

## 예시와 반례

:::example[홀짝만 다른 두 무작위 단어]
$n \ge 2$라 하고, $1$의 개수가 짝수인 길이 $n$인 단어 $2^{n-1}$개에서 균등하게 뽑은 단어를 $X$, $\{0, 1\}^n$에서 균등하게 뽑은 단어를 $Y$라 합시다. 두 분포는 통계적으로 멉니다. $X$의 확률은 짝수인 단어마다 $2^{-(n-1)}$이고 $Y$의 확률은 모든 단어에서 $2^{-n}$이므로 $\operatorname{sd}(X, Y) = \frac{1}{2}$입니다.

글자를 모두 $\oplus$로 더한 값을 내는 회로는 게이트가 $4(n - 1)$개입니다. 이 값이 $1$일 확률은 $X$에서 $0$, $Y$에서 $\frac{1}{2}$이므로 이점이 $\frac{1}{2}$입니다. 따라서 $s \ge 4(n - 1)$이고 $\varepsilon < \frac{1}{2}$이면 $X \approx_{s,\varepsilon} Y$가 아닙니다.

그런데 $s \le n - 2$이면 $X \approx_{s,0} Y$입니다. 출력의 번호 하나에서 시작해, 가장 큰 게이트의 번호를 그 게이트가 읽는 번호들로 바꾸는 일을 게이트가 남지 않을 때까지 되풀이합시다. 한 번에 번호가 하나 이하로 늘고 게이트마다 한 번 이하로 바꾸므로, 출력은 많아야 $s + 1 \le n - 1$개의 입력에만 달려 있습니다. $X$에서 정해진 자리 $n - 1$개 이하를 읽으면 그 글자들은 $Y$에서와 똑같이 균등합니다. 남은 자리가 홀짝을 맞추기 때문입니다. 작은 회로에게는 두 단어가 같습니다.
:::

:::example[치우친 동전을 두 번 보기]
$0 < \delta \le \frac{1}{2}$이고 $X$는 $1$일 확률이 $\frac{1}{2} + \delta$인 한 글자, $Y$는 균등한 한 글자라 합시다. 글자를 그대로 내는 크기 $0$인 판별자의 이점이 $\delta$이고, 통계적 거리도 $\delta$입니다. 서로 독립인 $X_1, X_2$와 $Y_1, Y_2$를 두 개씩 보면 두 글자의 논리곱을 내는 크기 $1$인 판별자의 이점은
$$
\begin{aligned}
&\bigl(\tfrac{1}{2} + \delta\bigr)^2 - \tfrac{1}{4} \\
&\quad = \delta + \delta^2
\end{aligned}
$$
입니다. 하나를 볼 때보다 크지만 (4)가 주는 상한 $2\delta$보다는 크지 않습니다.
:::

:::counterexample[독립이 아니면 조각마다 같아도 이은 단어는 다를 수 있다]
$U$, $U'$을 서로 독립인 균등한 한 글자라 하고 $UU$와 $UU'$을 견줍시다. 첫 조각끼리도 둘째 조각끼리도 분포가 같으므로 조각마다의 이점은 $0$입니다. 그러나 두 글자의 $\oplus$를 내는 크기 $4$인 판별자는 $UU$에서 늘 $0$을, $UU'$에서 확률 $\frac{1}{2}$로 $1$을 냅니다. 이점은 $\frac{1}{2}$입니다. (4)는 $X_1, \dots, X_t$가 서로 독립이라고 가정합니다. $UU$는 이 가정을 어깁니다.
:::

:::counterexample[오차를 더하지 않으면 이어 갈 수 없는 예]
$1$일 확률이 $0.5$, $0.6$, $0.7$인 한 글자를 차례로 $X$, $Y$, $Z$라 합시다. 통계적 거리가 $0.1$이므로 모든 $s$에서 $X \approx_{s,0.1} Y$이고 $Y \approx_{s,0.1} Z$입니다. 그러나 글자를 그대로 내는 판별자가 $X$와 $Z$를 구별하는 이점은 $0.2$이므로 $X \approx_{s,0.1} Z$가 아닙니다. (1)에서 $\varepsilon$과 $\varepsilon'$을 더한 것이 여기서는 꼭 맞습니다.
:::

## 확인 질문

:::check[$X \approx_{s,\varepsilon} Y$이고 단어를 거꾸로 뒤집은 것이 $\bar{X}$, $\bar{Y}$입니다. $\bar{X} \approx_{s,\varepsilon} \bar{Y}$인가요?]
그렇습니다. 뒤집기는 출력의 번호만 바꾸면 되므로 크기가 $0$인 회로로 계산됩니다. (2)의 (i)에서 $r = 0$입니다.
:::

:::check[$X \approx_{s,0.02} Y$입니다. 둘 가운데 하나를 동전으로 골라 보여 줄 때, 크기가 $s$ 이하인 판별자가 어느 쪽인지 맞힐 확률은 많아야 얼마인가요? 표본을 서로 독립으로 다섯 개 보여 주면 어떤가요?]
하나를 보여 주면 (5)에 의해 $0.51$ 이하입니다. 같은 쪽에서 뽑은 다섯 개를 보여 주면 (4)에 의해 이은 단어는 $(s, 0.1)$-구별되지 않으므로 $0.55$ 이하입니다.
:::
