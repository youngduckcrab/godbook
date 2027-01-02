---
title: 평균이 없을 때의 강법칙
title_en: "The Strong Law Without a Finite Mean"
aliases: ["강법칙의 역", "기댓값이 무한일 때의 강법칙", "강법칙의 필요조건", "converse of the strong law of large numbers", "strong law with infinite mean"]
kind: theorem
field: probability
msc: ["60F15", "60F20"]
level: grad
summary: "쌍마다 독립이고 같은 분포를 갖는 열에서 절댓값의 기댓값이 무한이면 처음 n개의 평균이 거의 확실히 유계가 아니라는 것을 증명한다. 따라서 평균이 양의 확률로 유계인 것과 적분가능한 것이 같다. 음의 부분만 적분가능하고 양의 부분의 기댓값이 무한이면 평균은 거의 확실히 끝없이 커진다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, measurable-function, etemadi-strong-law, second-borel-cantelli-lemma, monotone-convergence-theorem-for-integrals, finite-sum-of-reals, limit-of-sequence]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 7절 Theorem 7.11, Remark 7.12 (p.53)"
    checked: original
    note: "Remark 7.12 는 X₁ ≥ 0 이고 기댓값이 ∞ 이면 X₁ ∧ k 에 강법칙을 써서 극한이 ∞ 인 꼴도 성립한다고 적는다. (3)은 같은 길이고, 출처의 강법칙은 독립이고 같은 분포를 갖는 열을 가정하지만 여기서는 쌍마다 독립만 가정하며 음의 부분이 적분가능한 경우까지 적는다."
  - ref: guney-theory-of-statistics
    loc: "5.3절 Theorem 5.14 (p.36), 5.6.3절 (p.39), 6.5절 Example 6.20 (p.48)"
    checked: original
    note: "출처는 독립이고 같은 분포를 갖는 열에서 평균이 실수 μ 로 거의 확실히 수렴하는 것과 적분가능하고 μ 가 기댓값인 것이 같다고 진술한다. 그 자리의 증명은 4차 적률이 있을 때의 수렴만 다룬다. (2)의 (a)와 (b)가 이 진술이고, 여기서는 쌍마다 독립만 가정한다. 출처는 그림(p.39)에서 기댓값이 없는 코시 분포의 평균이 드문 큰 관측에 거듭 뛰는 모습을 보인다. Example 6.20 은 그 평균이 다시 같은 코시 분포를 갖는다는 것을 특성함수로 보인다. 코시 분포는 마지막 확인 질문의 가정을 만족하는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 기댓값 $\mathbb{E}$, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 쌍마다 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]], 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 양의 부분 $X^+$와 음의 부분 $X^-$는 [[measurable-function|가측함수]]의 것이고 $X = X^+ - X^-$, $|X| = X^+ + X^-$이다. 실수열 $(a_n)$이 **$\infty$로 간다**는 것은 모든 실수 $M$에 대하여 어떤 번호부터 $a_n > M$이라는 뜻이고, $(-a_n)$이 $\infty$로 갈 때 $(a_n)$이 **$-\infty$로 간다**고 한다. 아래에서 $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 쌍마다 독립인 확률변수열이고 모든 $X_n$이 $X_1$과 같은 분포를 갖는다. $S_0 = 0$, $S_n = X_1 + \dots + X_n$이다.

다음이 성립한다.

1. ($X_1$이 적분가능하지 않을 때) $\mathbb{E}(|X_1|) = \infty$이면 거의 확실히, 모든 자연수 $K$에서 $|X_n| > Kn$인 $n$이 끝없이 많고 $n$번째 항이 $|S_n|/n$인 수열은 위로 유계가 아니다.
2. (평균이 수렴할 조건) 다음은 서로 같은 말이다.
   - (a) $X_1$은 적분가능하다.
   - (b) 실수열 $(S_n/n)$이 거의 확실히 수렴한다.
   - (c) 실수열 $(S_n/n)$이 유계인 점 전체는 사건이고 그 확률은 $0$보다 크다.

   이때 (b)의 극한은 거의 확실히 $\mathbb{E}(X_1)$이다.
3. (한쪽만 무한일 때) $\mathbb{E}(X_1^-) < \infty$이고 $\mathbb{E}(X_1^+) = \infty$이면 $S_n/n$은 거의 확실히 $\infty$로 간다. 특히 $X_1 \ge 0$이고 $\mathbb{E}(X_1) = \infty$이면 그렇다. $\mathbb{E}(X_1^+) < \infty$이고 $\mathbb{E}(X_1^-) = \infty$이면 $S_n/n$은 거의 확실히 $-\infty$로 간다.
:::

:::english
Let $(X_n)$ be a pairwise independent sequence of random variables on a probability space $(\Omega, \mathcal{F}, P)$, all with the same law as $X_1$, and put $S_0 = 0$, $S_n = X_1 + \dots + X_n$.

1. If $\mathbb{E}(|X_1|) = \infty$, then almost surely, for every $K \in \mathbb{N}$ there are infinitely many $n$ with $|X_n| > Kn$, and the sequence $|S_n|/n$ is not bounded above.
2. The following are equivalent: (a) $X_1$ is integrable; (b) $(S_n/n)$ converges to a real number almost surely; (c) the set where $(S_n/n)$ is bounded is an event of positive probability. In this case the limit in (b) is $\mathbb{E}(X_1)$ almost surely.
3. If $\mathbb{E}(X_1^-) < \infty$ and $\mathbb{E}(X_1^+) = \infty$, then $S_n/n \to \infty$ almost surely. In particular this holds if $X_1 \ge 0$ and $\mathbb{E}(X_1) = \infty$. If $\mathbb{E}(X_1^+) < \infty$ and $\mathbb{E}(X_1^-) = \infty$, then $S_n/n \to -\infty$ almost surely.
:::

## 직관

보험 회사가 해마다 사고 한 건을 처리한다고 합시다. 해마다의 사고는 서로 독립이고 크기의 분포가 같다고 합시다. 크기에 평균이 있으면 오랜 세월의 평균 지출은 그 평균으로 모입니다. 평균이 없을 만큼 큰 사고가 드물지 않으면 사정이 다릅니다. $n$년째에 그때까지의 햇수 $n$보다 큰 사고가 나는 일이 끝없이 되풀이되고, 그 한 건이 지금까지의 평균을 통째로 흔듭니다.

[[etemadi-strong-law|에테마디의 강법칙]]에서 평균이 있다는 것은 $|X_n| > n$인 일이 거의 확실히 유한 번뿐이라는 뜻으로 쓰였습니다. 평균이 없으면 쌍마다 독립인 사건의 둘째 보렐–칸텔리 보조정리가 반대의 답을 줍니다. 그러므로 이 가정은 증명의 편의를 위한 것이 아니라 결론에 꼭 필요한 것입니다.

값이 $0$ 이상이면 평균이 흔들리는 방향은 위쪽뿐입니다. 값을 $k$에서 잘라 낸 열의 평균은 잘라 낸 기댓값으로 모이고, 본래의 평균은 그보다 작을 수 없습니다. $k$를 키우면 아래에서 받치는 수가 끝없이 올라갑니다. 양쪽의 기댓값이 모두 무한이면 이 방법을 쓸 수 없고, 이 항목은 평균이 유계가 아니라는 것만 말합니다.

## 증명

:::idea
꼬리 확률의 합으로 $\mathbb{E}(|X_1|) = \infty$를 $\sum_{n=1}^{\infty} P(|X_n| > Kn) = \infty$로 바꾸고 둘째 보렐–칸텔리 보조정리를 쓴다. $|X_n|$이 크면 $|S_n|$과 $|S_{n-1}|$ 가운데 하나가 크다. (3)은 양의 부분을 $k$에서 잘라 강법칙을 쓴 뒤 $k$를 키운다.
:::

:::hint
$X_n = S_n - S_{n-1}$이다.
:::

:::hint
(3)에서 $X_i \ge \min\{X_i^+, k\} - X_i^-$이다.
:::

:::proof
**(1)** 자연수 $K$를 정하고 $A_n = \{|X_n| > Kn\}$이라 하자. $A_n \in \sigma(X_n)$이므로([[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)) $(A_n)$은 쌍마다 독립이다. 같은 분포를 가지므로 $P(A_n) = P(|X_1|/K > n)$이다. [[etemadi-strong-law|에테마디의 강법칙]]의 (1)을 $Z = |X_1|/K$에 쓰면 $\mathbb{E}(Z) = \infty$이므로 $\sum_{n=1}^{\infty} P(A_n) = \infty$이다. [[second-borel-cantelli-lemma|둘째 보렐–칸텔리 보조정리]]의 (3)에 의해 거의 확실히 끝없이 많은 $n$에서 $|X_n| > Kn$이다. 확률이 $1$인 사건의 열의 교집합은 확률이 $1$이므로, 거의 확실히 모든 $K$에서 그렇다.

그런 점을 하나 잡자. $|X_n| > Kn$이고 $n \ge 2$이면 $|X_n| \le |S_n| + |S_{n-1}|$이므로 $|S_n|$과 $|S_{n-1}|$ 가운데 하나는 $Kn/2$보다 크다. 앞의 경우 $|S_n|/n > K/2$이고, 뒤의 경우 $|S_{n-1}|/(n-1) > K/2$이다. $K$는 어떤 자연수여도 되므로 $(|S_n|/n)$은 위로 유계가 아니다.

**(2)** $(S_n/n)$이 유계인 점의 집합은 $\bigcup_{K=1}^{\infty} \bigcap_{n=1}^{\infty} \{|S_n| \le Kn\}$이므로 사건이다. (a)이면 [[etemadi-strong-law|에테마디의 강법칙]]의 (2)에 의해 (b)이고 극한은 거의 확실히 $\mathbb{E}(X_1)$이다. 수렴하는 수열은 유계이므로 (b)이면 (c)의 확률이 $1$이다. (a)가 아니면 (1)에 의해 (c)의 확률이 $0$이므로, (c)이면 (a)이다.

**(3)** 자연수 $k$에 대하여 $U_i = \min\{X_i^+, k\}$라 하자. $(U_i)$와 $(X_i^-)$는 $X_i$에 보렐 가측함수를 씌운 것이고 $U_1$, $X_1^-$은 적분가능하다. [[etemadi-strong-law|에테마디의 강법칙]]의 (4)에 의해 거의 확실히 $\frac{1}{n}\sum_{i=1}^{n} (U_i - X_i^-)$는 $\mathbb{E}(U_1) - \mathbb{E}(X_1^-)$로 수렴한다. $X_i \ge U_i - X_i^-$이므로 그런 점에서는 어떤 번호부터
$$
\begin{aligned}
\frac{S_n}{n} &> \mathbb{E}\bigl(\min\{X_1^+, k\}\bigr) \\
&\quad - \mathbb{E}(X_1^-) - 1
\end{aligned}
$$
이다. 거의 확실히 모든 $k$에서 이것이 성립한다. [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\mathbb{E}\bigl(\min\{X_1^+, k\}\bigr)$는 $k$가 커질 때 단조증가하고 그 극한은 $\mathbb{E}(X_1^+) = \infty$이므로, 오른쪽은 $k$를 크게 잡아 어떤 실수보다도 크게 할 수 있다. 따라서 $S_n/n$은 거의 확실히 $\infty$로 간다. 마지막 문장은 $(-X_n)$에 앞의 것을 쓴 것이다. $(-X)^+ = X^-$이고 $(-X)^- = X^+$이다.
:::

## 예시와 반례

:::example[뒷면이 나올 때마다 두 배가 되는 상금]
$\Omega = \mathbb{N}$, $P(\{k\}) = 2^{-k}$이라 하고 상금을 $X(k) = 2^k$이라 합시다. $k$마다 $2^k \cdot 2^{-k} = 1$이 더해지므로 $\mathbb{E}(X) = \infty$입니다. 꼬리로 보아도 같습니다. $2^{j-1} \le n < 2^j$이면 $P(X > n) = P(\{k : k \ge j\}) = 2^{1-j}$이고 그런 $n$이 $2^{j-1}$개라서, 묶음마다 합이 $1$입니다. 상금을 $2^J$에서 자르면 기댓값은 $J + 1$로 유한합니다. 상금이 $X$와 같은 분포를 갖는 쌍마다 독립인 열이 주어지면 (3)에 의해 처음 $n$번의 평균 상금은 거의 확실히 $\infty$로 갑니다.
:::

:::counterexample[쌍마다 독립이 아니면 평균이 없어도 수렴할 수 있다]
위의 $X$를 잡고 모든 $n$에서 $X_n = X$라 합시다. 모두 같은 분포를 갖고 $\mathbb{E}(|X_1|) = \infty$이지만 $S_n/n = X$는 모든 점에서 실수 $X$로 수렴합니다. (1)과 (3)의 결론이 모두 틀립니다.
:::

:::counterexample[첫 항만 평균이 없는 독립인 열]
위의 $X$를 첫 항으로 하고 $n \ge 2$에서 $X_n = 0$이라 합시다. 상수함수는 어떤 확률변수와도 독립이므로 $(X_n)$은 독립입니다. $\mathbb{E}(|X_1|) = \infty$이지만 $S_n/n = X/n$은 모든 점에서 $0$으로 수렴합니다. 같은 분포를 갖는다는 가정이 없으면 (1)의 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[(2)의 가정 아래에서 $(S_n/n)$이 수렴하는 점 전체의 확률이 $1/2$일 수 있는가?]
없습니다. 수렴하면 유계이므로 (c)가 성립하고, 그러면 (b)에 의해 그 확률은 $1$입니다. 이 확률은 $0$이나 $1$입니다.
:::

:::check[$X_1$과 $-X_1$이 같은 분포를 갖고 $\mathbb{E}(|X_1|) = \infty$이면 (3)을 쓸 수 있는가?]
쓸 수 없습니다. $X_1^+$와 $X_1^-$가 같은 분포를 가지므로 두 기댓값이 모두 $\infty$입니다. 이때 이 항목에서 얻는 것은 (1)뿐으로, $(S_n/n)$은 거의 확실히 유계가 아닙니다.
:::
