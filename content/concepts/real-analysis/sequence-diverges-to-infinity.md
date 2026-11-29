---
title: 무한대로 발산하는 수열
title_en: Sequence Diverging to Infinity
aliases: [무한대로 발산, ∞로 발산, −∞로 발산, 음의 무한대로 발산, diverges to infinity, diverges to minus infinity]
kind: definition
field: real-analysis
msc: ["40A05"]
level: undergrad
summary: 모든 실수 K 에 대하여 어느 번호부터 모든 항이 K 보다 크면 수열이 ∞ 로 발산한다고 한다. 단조증가이고 위로 유계가 아닌 수열은 ∞ 로 발산하고, 비교, 합과 양수배, 역수, 부분수열과 꼬리에 관한 성질이 성립한다.
requires: [natural-numbers-are-infinite, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, sequence, limit-of-sequence, limit-is-unique, basic-limits, convergent-sequence-is-bounded, monotone-convergence-theorem, tail-of-a-sequence, subsequence, series-and-partial-sums, harmonic-series-diverges]
sources:
  - ref: lebl-basic-analysis
    loc: 2.3.4절 Infinite limits, Definition 2.3.9, Proposition 2.3.10, Example 2.3.11 (p.79), Example 2.3.14 (p.80); 2.3.5절 Exercise 2.3.13, 2.3.14 (p.82); 2.5.3절 Example 2.5.11 (p.90–91); 2.5.4절 Proposition 2.5.13 과 그 뒤 문단 (p.92); 2.5.5절 Proposition 2.5.16 의 증명 (p.93–94); 2.2.2절 p.66 의 경고 문단
    checked: original
    note: "출처의 Definition 2.3.9(p.79)는 모든 K ∈ ℝ 에 M ∈ ℕ 이 있어 n ≥ M 이면 x_n > K 일 때 수열이 diverges to infinity 라 하고 lim x_n := ∞ 로 쓰며, −∞ 도 같은 꼴로 정의한다. 이 항목의 정의와 같다. 이 항목은 limit-is-unique 의 lim 기호를 수렴하는 수열에만 쓰므로 'lim x_n = ∞' 를 쓰지 않고 말로만 적는다. 출처의 각주는 'converges to infinity' 라고 말하기도 한다고 적는다. 출처의 Proposition 2.3.10(p.79)은 단조이고 유계가 아닌 수열이 증가하면 ∞ 로, 감소하면 −∞ 로 발산한다는 것이고 이 항목의 (5)의 한 방향이다. 출처는 감소하는 경우만 증명하고 증가하는 경우를 Exercise 2.3.14 c)(p.82)로 넘긴다. Exercise 2.3.14 c) 는 단조증가 수열의 극한이 유한하거나 ∞ 이고 어느 쪽이든 sup 과 같다는 것으로, (5)의 '수렴하거나 ∞ 로 발산한다'와 같은 내용이다. 출처의 Example 2.3.11(p.79)은 n, n², −n 을 들고 확인을 독자에게 맡긴다. 이 항목의 (4)가 그 가운데 n 과 −n 이다. 반례 '$n$번째 항이 $(-1)^n n$인 수열'은 Exercise 2.3.13 a)(p.82, lim inf = −∞ 이고 lim sup = ∞ 인 수열은 수렴하지도 ±∞ 로 발산하지도 않는다)와 같은 결론을 보이는 예이고, Example 2.3.14(p.80, 홀수 번째 0, 짝수 번째 n 인 수열)와 같이 위로 유계가 아니지만 ∞ 로 발산하지 않는 수열이다. 반례 '$\\infty$로 발산하는 수열과 $-\\infty$로 발산하는 수열의 합'의 첫째 쌍은 출처 p.66(2.2절)이 n²/(n + 1) − n 의 극한은 있지만 n²/(n + 1) 과 n 이 수렴하지 않으므로 극한의 차로 쓰는 것은 뜻이 없다(nonsense)고 경고하는 것과 같은 발상이다. 예시 '$n$번째 항이 $n^2 - 10n$인 수열'은 Example 2.3.11 의 n² 처럼 n 의 이차식인 수열이다. (11)의 (i)은 Proposition 2.5.13(p.92, 항이 0 이상인 급수는 부분합이 위로 유계일 때 정확히 수렴한다)과 그 뒤 문단(무한 극한을 허락하면 급수가 무한대로 발산할 때도 부등식이 성립한다), 그리고 Proposition 2.5.16(비교 판정법)의 증명(p.94)이 발산하는 급수의 부분합에 대해 '결국 모든 실수보다 커진다'고 적는 것과 같은 내용이다. (11)의 (ii)의 조화급수의 부분합이 위로 유계가 아니라는 것은 Example 2.5.11(p.90–91)이다. 이 항목은 그것을 harmonic-series-diverges 의 (3)과 이 항목의 (5)로 얻는다."
  - ref: trench-real-analysis
    loc: "4.1절 Sequences of Real Numbers, 소절 Sequences Diverging to ±∞ (trench_real_analysis.tex:13078–13092), Example 4.1.3 (tex:13094–13112), Example 4.1.4 (tex:13138–13143), Theorem 4.1.6 과 그 증명 (tex:13183–13213), Exercise 4.1.12, 4.1.16, 4.1.18, 4.1.21, 4.1.22 (tex:13917, 13947, 13963, 13994, 14004); 4.2절 Earlier Topics Revisited with Sequences, Theorem 4.2.2, 4.2.3 (tex:14238, 14266), Exercise 4.2.2 (tex:14505–14517); 1.1절 소절 The Extended Real Number System (tex:1082–1086); 4.3절 Infinite Series of Constants, Theorem 4.3.8 (tex:14931)"
    checked: original
    note: "출처는 소절 'Sequences Diverging to ±∞'(tex:13078–13092)에서 모든 실수 a 에 대하여 충분히 큰 n 에서 s_n > a 일 때 lim s_n = ∞ 라 쓰고, lim s_n 이 유한할 때만 수렴한다고 보며 이 구별을 드러내려고 'diverges to ∞' 라 부른다고 적는다. '충분히 큰 n 에서'를 '자연수 M 이 있어 M 이상인 모든 n 에서'로 읽으면 이 항목의 정의와 같다. 예시 '$n$번째 항이 $n^2 - 10n$인 수열'은 Example 4.1.3(tex:13094–13112)의 n − n² 처럼 n 의 이차식인 수열이다(출처는 제곱근으로 번호를 잡고, 이 항목은 n(n − 10) 으로 나누어 (9)의 (iii)을 쓴다). 반례 '$n$번째 항이 $(-1)^n n$인 수열'은 Example 4.1.4(tex:13138–13143)가 위로도 아래로도 유계가 아니라고 적는 수열과 같고, Example 4.1.3 의 (−1)ⁿn³ 이 발산하지만 ±∞ 로 발산하지 않는다는 것과 같은 결론이다. 같은 수열 (−1)ⁿn 은 4.2절 Exercise 4.2.2 (a)(tex:14511, 부분수열의 극한이 될 수 있는 확장 실수를 모두 찾으라)에도 나온다. Theorem 4.1.6(tex:13183)은 단조증가 수열의 극한이 sup 이라는 것을 sup 이 ∞ 인 경우까지 진술하고 증명하며(감소하는 경우는 Exercise 4.1.8), (5)와 같은 내용이다. Exercise 4.1.12(tex:13917)는 유계가 아닌 단조 수열이 ∞ 나 −∞ 로 발산함을 증명하라는 것이다. 출처는 확장 실수의 계산으로 진술한다: Exercise 4.1.16(상수배, 0 이 아닌 상수), 4.1.18(합, s + t 가 정의될 때), 4.1.21(곱, st 가 정의될 때), 4.1.22(몫, s/t 가 정의되고 t ≠ 0 일 때). 이 항목은 ∞ 를 수로 쓰지 않으므로 이것들을 경우로 나누어 (9)와 (10)으로 진술하고, 합은 '아래로 유계'를, 곱은 '어느 번호부터 양의 상수 이상'을 가정으로 적었다. 반례 '$\\infty$로 발산하는 수열과 $-\\infty$로 발산하는 수열의 합'은 출처 1.1절(tex:1082–1086)이 ∞ − ∞ 를 부정형(indeterminate form)이라 하여 정의하지 않고 Exercise 4.1.18 이 s + t 가 정의될 때만 합을 진술하는 것과 같은 발상이다. 확인 질문 '$(x_n)$이 $\\infty$로 발산하면 $n$번째 항이 $x_n^2$인 수열은 어떻게 되는가?'는 Exercise 4.1.21 을 s = t = ∞ 에 쓴 것이고, 확인 질문 '$(x_n)$이 $\\infty$로, $(y_n)$이 $-\\infty$로 발산하면 $n$번째 항이 $x_n - y_n$인 수열은 어떻게 되는가?'는 Exercise 4.1.16 과 4.1.18 을 함께 쓴 것과 같은 발상이다. Exercise 4.1.22 의 s_n = 1 인 경우는 (10)의 (iii)의 한 방향(∞ 로 발산하면 역수가 0 으로 수렴한다)이다. Theorem 4.2.2(tex:14238)는 극한이 확장 실수 s 인 수열의 모든 부분수열이 s 로 간다는 것이고(±∞ 인 경우의 증명은 Exercise 4.2.4), (6)의 (i)과 같다. Theorem 4.2.3(tex:14266)은 단조 수열이 극한이 s(확장 실수)인 부분수열을 가지면 수열의 극한도 s 라는 것이고, s = ±∞ 인 경우가 (6)의 (ii)에 해당한다. Theorem 4.3.8(tex:14931)은 어느 번호부터 항이 0 이상인 급수가 부분합이 유계이면 수렴하고 아니면 ∞ 로 발산하며 이 둘뿐이라는 것으로, (11)의 (i)과 같은 내용이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
수열과 그 항, 위로 유계·아래로 유계·유계, 단조증가·단조감소는 [[sequence]]의 것이고, 수렴과 발산은 [[limit-of-sequence]]의 것이다. 수열의 꼬리는 [[tail-of-a-sequence]], 첨자열과 부분수열은 [[subsequence]], 부분합 수열과 급수의 수렴·발산은 [[series-and-partial-sums]]의 것이다. 아래에서 식으로 쓴 수열은 [[sequence]]의 (1)로 정한 것이다. $(x_n)$을 수열이라 하자.

**무한대로의 발산.** $(x_n)$이 **$\infty$로 발산한다**(diverges to infinity)는 것은 정확히, 모든 실수 $K$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $K < x_n$일 때이다. $(x_n)$이 **$-\infty$로 발산한다**(diverges to minus infinity)는 것은 정확히, 모든 실수 $K$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $x_n < K$일 때이다. $M$은 $K$마다 따로 골라도 된다. 여기서 $\infty$와 $-\infty$는 수가 아니라 "$\infty$로 발산한다", "$-\infty$로 발산한다"라는 말의 일부이다. [[limit-is-unique]]의 기호 $\lim_{n \to \infty}$는 수렴하는 수열에만 쓰므로, $\infty$나 $-\infty$로 발산하는 수열에는 이 기호를 쓰지 않는다.

다음이 성립한다. 아래에서 $(y_n)$도 수열이다.

1. (부호 바꾸기) $(x_n)$이 $-\infty$로 발산하는 것은 정확히 $n$번째 항이 $-x_n$인 수열이 $\infty$로 발산할 때이다.
2. (등호를 허락한 꼴) $(x_n)$이 $\infty$로 발산하는 것은 정확히, 모든 실수 $K$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $K \le x_n$일 때이다. $(x_n)$이 $-\infty$로 발산하는 것은 정확히, 모든 실수 $K$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $x_n \le K$일 때이다.
3. (유계와 발산) $(x_n)$이 $\infty$로 발산하면 $(x_n)$은 위로 유계가 아니고 아래로 유계이며, 수렴하지 않는다. 곧 발산한다. $(x_n)$이 $-\infty$로 발산하면 $(x_n)$은 아래로 유계가 아니고 위로 유계이며, 수렴하지 않는다. 따라서 $\infty$로 발산하면서 $-\infty$로도 발산하는 수열은 없다.
4. ($n$과 $-n$) $n$번째 항이 $n$인 수열은 $\infty$로 발산하고, $n$번째 항이 $-n$인 수열은 $-\infty$로 발산한다.
5. (단조인 수열) $(x_n)$이 단조증가이면, $(x_n)$이 $\infty$로 발산하는 것은 정확히 $(x_n)$이 위로 유계가 아닐 때이다. 따라서 단조증가인 수열은 수렴하거나 $\infty$로 발산하고, 둘이 함께 일어나지는 않는다. $(x_n)$이 단조감소이면, $(x_n)$이 $-\infty$로 발산하는 것은 정확히 $(x_n)$이 아래로 유계가 아닐 때이다. 따라서 단조감소인 수열은 수렴하거나 $-\infty$로 발산하고, 둘이 함께 일어나지는 않는다.
6. (부분수열)
   - (i) $(x_n)$이 $\infty$로 발산하면 $(x_n)$의 모든 부분수열이 $\infty$로 발산한다. $(x_n)$이 $-\infty$로 발산하면 $(x_n)$의 모든 부분수열이 $-\infty$로 발산한다.
   - (ii) $(x_n)$이 단조증가이고 위로 유계가 아닌 부분수열을 가지면 $(x_n)$은 $\infty$로 발산한다. $(x_n)$이 단조감소이고 아래로 유계가 아닌 부분수열을 가지면 $(x_n)$은 $-\infty$로 발산한다. (3)에 의해, $\infty$로 발산하는 부분수열은 위로 유계가 아니고 $-\infty$로 발산하는 부분수열은 아래로 유계가 아니다.
7. (꼬리) $J$를 자연수라 하자. $(x_n)$이 $\infty$로 발산하는 것은 정확히 $(x_n)$의 $J$-꼬리가 $\infty$로 발산할 때이고, $(x_n)$이 $-\infty$로 발산하는 것은 정확히 $(x_n)$의 $J$-꼬리가 $-\infty$로 발산할 때이다.
8. (비교) 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $x_n \le y_n$이라 하자. $(x_n)$이 $\infty$로 발산하면 $(y_n)$도 $\infty$로 발산하고, $(y_n)$이 $-\infty$로 발산하면 $(x_n)$도 $-\infty$로 발산한다.
9. (합, 상수배, 곱) $(x_n)$이 $\infty$로 발산한다고 하자.
   - (i) $(y_n)$이 아래로 유계이면 $n$번째 항이 $x_n + y_n$인 수열은 $\infty$로 발산한다. 특히 $(y_n)$이 수렴하거나 $\infty$로 발산하면 그렇다.
   - (ii) 실수 $c$가 $0 < c$이면 $n$번째 항이 $c\,x_n$인 수열은 $\infty$로 발산하고, $c < 0$이면 $-\infty$로 발산한다.
   - (iii) 양의 실수 $d$와 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $d \le y_n$이면, $n$번째 항이 $x_n y_n$인 수열은 $\infty$로 발산한다. 특히 $(y_n)$이 양의 실수로 수렴하거나 $\infty$로 발산하면 그렇다.
10. (역수)
    - (i) $(x_n)$이 $\infty$로 발산하면 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $0 < x_n$이다. $(x_n)$이 $-\infty$로 발산하면 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $x_n < 0$이다.
    - (ii) 모든 자연수 $n$에서 $x_n \ne 0$이면, $n$번째 항이 $|x_n|$인 수열이 $\infty$로 발산하는 것은 정확히 $n$번째 항이 $x_n^{-1}$인 수열이 $0$으로 수렴할 때이다.
    - (iii) 모든 자연수 $n$에서 $0 < x_n$이면, $(x_n)$이 $\infty$로 발산하는 것은 정확히 $n$번째 항이 $x_n^{-1}$인 수열이 $0$으로 수렴할 때이다. 모든 자연수 $n$에서 $x_n < 0$이면, $(x_n)$이 $-\infty$로 발산하는 것은 정확히 $n$번째 항이 $x_n^{-1}$인 수열이 $0$으로 수렴할 때이다.
11. (항이 $0$ 이상인 급수)
    - (i) 모든 자연수 $n$에서 $0 \le x_n$이고 $(s_n)$이 $(x_n)$의 부분합 수열이면, $(x_n)$의 급수가 발산하는 것은 정확히 $(s_n)$이 $\infty$로 발산할 때이다. 따라서 이때 $(s_n)$은 수렴하거나 $\infty$로 발산한다.
    - (ii) $n$번째 항이 $n^{-1}$인 수열의 부분합 수열, 곧 [[harmonic-series-diverges|조화급수]]의 부분합 수열은 $\infty$로 발산한다.
:::

:::english
Sequences and their terms, bounded above, bounded below, bounded, monotone increasing and monotone decreasing are as in the entry on sequences; convergence and divergence are as in the entry on limits of sequences. Tails of sequences, index sequences and subsequences, and sequences of partial sums with convergence and divergence of series are as in their entries. Sequences written by formulas below are defined by (1) of the entry on sequences. Let $(x_n)$ be a sequence.

**Divergence to infinity.** $(x_n)$ **diverges to infinity** ($\infty$) exactly when for every real number $K$ there is a natural number $M$ such that $K < x_n$ for every natural number $n \ge M$. $(x_n)$ **diverges to minus infinity** ($-\infty$) exactly when for every real number $K$ there is a natural number $M$ such that $x_n < K$ for every natural number $n \ge M$. The number $M$ may be chosen separately for each $K$. Here $\infty$ and $-\infty$ are not numbers but parts of the phrases "diverges to $\infty$" and "diverges to $-\infty$". The symbol $\lim_{n \to \infty}$ is used only for convergent sequences, so it is not used for sequences diverging to $\infty$ or $-\infty$.

The following hold. Below, $(y_n)$ is also a sequence.

1. (Changing sign) $(x_n)$ diverges to $-\infty$ exactly when the sequence whose $n$th term is $-x_n$ diverges to $\infty$.
2. (Form with equality allowed) $(x_n)$ diverges to $\infty$ exactly when for every real $K$ there is a natural number $M$ such that $K \le x_n$ for every natural number $n \ge M$. $(x_n)$ diverges to $-\infty$ exactly when for every real $K$ there is a natural number $M$ such that $x_n \le K$ for every natural number $n \ge M$.
3. (Boundedness and divergence) If $(x_n)$ diverges to $\infty$, then $(x_n)$ is not bounded above, is bounded below, and does not converge; that is, it diverges. If $(x_n)$ diverges to $-\infty$, then $(x_n)$ is not bounded below, is bounded above, and does not converge. Hence no sequence diverges both to $\infty$ and to $-\infty$.
4. ($n$ and $-n$) The sequence whose $n$th term is $n$ diverges to $\infty$, and the sequence whose $n$th term is $-n$ diverges to $-\infty$.
5. (Monotone sequences) If $(x_n)$ is monotone increasing, then $(x_n)$ diverges to $\infty$ exactly when $(x_n)$ is not bounded above. Hence a monotone increasing sequence either converges or diverges to $\infty$, and not both. If $(x_n)$ is monotone decreasing, then $(x_n)$ diverges to $-\infty$ exactly when $(x_n)$ is not bounded below. Hence a monotone decreasing sequence either converges or diverges to $-\infty$, and not both.
6. (Subsequences)
   - (i) If $(x_n)$ diverges to $\infty$, then every subsequence of $(x_n)$ diverges to $\infty$. If $(x_n)$ diverges to $-\infty$, then every subsequence of $(x_n)$ diverges to $-\infty$.
   - (ii) If $(x_n)$ is monotone increasing and has a subsequence that is not bounded above, then $(x_n)$ diverges to $\infty$. If $(x_n)$ is monotone decreasing and has a subsequence that is not bounded below, then $(x_n)$ diverges to $-\infty$. By (3), a subsequence diverging to $\infty$ is not bounded above, and a subsequence diverging to $-\infty$ is not bounded below.
7. (Tails) Let $J$ be a natural number. $(x_n)$ diverges to $\infty$ exactly when the $J$-tail of $(x_n)$ diverges to $\infty$, and $(x_n)$ diverges to $-\infty$ exactly when the $J$-tail of $(x_n)$ diverges to $-\infty$.
8. (Comparison) Suppose there is a natural number $N$ such that $x_n \le y_n$ for every natural number $n \ge N$. If $(x_n)$ diverges to $\infty$, then so does $(y_n)$; if $(y_n)$ diverges to $-\infty$, then so does $(x_n)$.
9. (Sums, constant multiples, products) Suppose $(x_n)$ diverges to $\infty$.
   - (i) If $(y_n)$ is bounded below, then the sequence whose $n$th term is $x_n + y_n$ diverges to $\infty$. In particular, this holds if $(y_n)$ converges or diverges to $\infty$.
   - (ii) For a real number $c$, if $0 < c$ then the sequence whose $n$th term is $c\,x_n$ diverges to $\infty$, and if $c < 0$ it diverges to $-\infty$.
   - (iii) If there are a positive real number $d$ and a natural number $N$ such that $d \le y_n$ for every natural number $n \ge N$, then the sequence whose $n$th term is $x_n y_n$ diverges to $\infty$. In particular, this holds if $(y_n)$ converges to a positive real number or diverges to $\infty$.
10. (Reciprocals)
    - (i) If $(x_n)$ diverges to $\infty$, then there is a natural number $M$ such that $0 < x_n$ for every natural number $n \ge M$. If $(x_n)$ diverges to $-\infty$, then there is a natural number $M$ such that $x_n < 0$ for every natural number $n \ge M$.
    - (ii) If $x_n \ne 0$ for every natural number $n$, then the sequence whose $n$th term is $|x_n|$ diverges to $\infty$ exactly when the sequence whose $n$th term is $x_n^{-1}$ converges to $0$.
    - (iii) If $0 < x_n$ for every natural number $n$, then $(x_n)$ diverges to $\infty$ exactly when the sequence whose $n$th term is $x_n^{-1}$ converges to $0$. If $x_n < 0$ for every natural number $n$, then $(x_n)$ diverges to $-\infty$ exactly when the sequence whose $n$th term is $x_n^{-1}$ converges to $0$.
11. (Series with nonnegative terms)
    - (i) If $0 \le x_n$ for every natural number $n$ and $(s_n)$ is the sequence of partial sums of $(x_n)$, then the series of $(x_n)$ diverges exactly when $(s_n)$ diverges to $\infty$. Hence in this case $(s_n)$ either converges or diverges to $\infty$.
    - (ii) The sequence of partial sums of the sequence whose $n$th term is $n^{-1}$, that is, of the harmonic series, diverges to $\infty$.
:::

## 직관

$(x_n)$이 $\infty$로 발산한다는 것은 "어떤 높이에 선을 그어도, 어느 번호부터는 모든 항이 그 선 위에 있다"는 말입니다. 떠오르는 풍선에 높이를 하나 정해 주면 풍선이 언젠가 그 높이를 넘고, 그 뒤로는 다시 그 아래로 내려오지 않는 것과 같습니다. 비유의 "높이를 하나 정해 주면"이 정의의 "모든 실수 $K$에 대하여"이고, "언젠가"가 "자연수 $M$이 있어", "그 뒤로는 다시 내려오지 않는다"가 "$M$ 이상인 모든 $n$에서 $K < x_n$"입니다. 높이를 높게 잡을수록 그 높이를 넘는 때가 늦어질 수 있으므로 $M$은 $K$마다 다를 수 있습니다.

위로 유계가 아니라는 것만으로는 이 정의가 되지 않습니다. 위로 유계가 아니라는 것은 어떤 높이든 그것을 넘는 항이 **하나는** 있다는 말일 뿐이고, 넘은 뒤에 다시 내려와도 됩니다(아래 반례 '$n$번째 항이 $(-1)^n n$인 수열'). 단조증가인 수열은 한 번 넘으면 다시 내려오지 않으므로 두 말이 같아집니다. 그것이 (5)입니다. 거꾸로 $\infty$로 발산하는 수열이 단조일 필요는 없습니다(아래 첫째 예시).

$\infty$로 발산하는 수열은 (3)에 의해 수렴하지 않으므로 [[limit-of-sequence|수열의 극한]]의 뜻으로 발산하는 수열입니다. [[limit-is-unique|극한의 유일성]]의 기호 $\lim_{n \to \infty}$는 수렴하는 수열에만 쓰므로, 이 항목은 $\infty$를 극한값처럼 쓰는 $\lim_{n \to \infty} x_n = \infty$라는 식을 쓰지 않고 "$\infty$로 발산한다"고 말로만 씁니다. 급수와 멱급수 강의의 몇 항목은 이 말 없이 같은 내용을 정의를 펼친 꼴로 적었습니다. [[limit-comparison-test|극한 비교 판정법]]의 (3)과 [[ratio-formula-for-radius|비로 구하는 수렴 반지름]]의 (3)의 가정 "모든 실수 $B$에 대하여 어느 번호부터 $B \le q_n$"은 (2)에 의해 $(q_n)$이 $\infty$로 발산한다는 것이고, [[riemann-rearrangement-theorem|리만 재배열 정리]]의 (2)는 두 재배열의 부분합 수열이 각각 $\infty$와 $-\infty$로 발산한다는 것입니다.

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이고, "순서 성질 (3)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"처럼 쓴 것은 [[absolute-value]]의 번호이다. 자연수는 양의 정수이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술) (K7)에 의해 실수이며, 자연수 사이의 부등식은 순서 성질 (10)에 의해 실수의 부등식으로 읽는다. 정수의 합과 차는 정수이다([[even-and-odd]]). 다음을 (ㄱ)이라 부른다: 자연수 $M_1$, $M_2$에 대하여 $\max\{M_1, M_2\}$는 절댓값 (10)에 의해 $M_1$이거나 $M_2$이므로 자연수이고, 자연수 $n$이 $n \ge \max\{M_1, M_2\}$이면 절댓값 (10)과 순서 성질 (1)의 (v)에 의해 $n \ge M_1$이고 $n \ge M_2$이다.

**1의 증명.** 실수 $a$에 대하여 순서 성질 (3)의 (iii)과 (K9)의 $-(-a) = a$에 의해, $x_n < -a$인 것은 정확히 $a < -x_n$일 때이고 $-a < -x_n$인 것은 정확히 $x_n < a$일 때이다. $(x_n)$이 $-\infty$로 발산한다고 하고 실수 $K$를 잡는다. 정의를 실수 $-K$에 쓰면 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $x_n < -K$, 곧 $K < -x_n$이다. 따라서 $n$번째 항이 $-x_n$인 수열은 $\infty$로 발산한다. 거꾸로 그 수열이 $\infty$로 발산한다고 하고 실수 $K$를 잡는다. 그 정의를 실수 $-K$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $-K < -x_n$, 곧 $x_n < K$이다. 따라서 $(x_n)$은 $-\infty$로 발산한다.

**2의 증명.** $K < x_n$이면 [[real-order-axioms]]의 $\le$의 정의에 의해 $K \le x_n$이므로, $(x_n)$이 $\infty$로 발산하면 (2)의 조건이 성립한다. 거꾸로 (2)의 조건이 성립한다고 하고 실수 $K$를 잡는다. 순서 성질 (5)의 (ii)에 의해 $0 < 1$이고, 순서 성질 (2)의 (ii)와 (K1), (K4)에 의해 $K = 0 + K < 1 + K = K + 1$이다. 조건을 $K + 1$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $K + 1 \le x_n$이고, 순서 성질 (1)의 (v)에 의해 $K < x_n$이다. $-\infty$의 경우: $x_n < K$이면 $\le$의 정의에 의해 $x_n \le K$이므로, $(x_n)$이 $-\infty$로 발산하면 조건이 성립한다. 거꾸로 조건이 성립한다고 하고 실수 $K$를 잡는다. 순서 성질 (3)의 (ii)에 의해 $-1 < 0$이므로 순서 성질 (2)의 (ii)와 (K1), (K4)에 의해 $K + (-1) < K + 0 = K$이다. 조건을 $K - 1 = K + (-1)$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $x_n \le K - 1$이고, 순서 성질 (1)의 (v)에 의해 $x_n < K$이다.

**3의 증명.** $(x_n)$이 $\infty$로 발산한다고 하자.

- **위로 유계가 아니다.** 모든 자연수 $n$에서 $x_n \le B$인 실수 $B$가 있다고 하자. 정의를 $K = B$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $B < x_n$이고, $n = M$에서 $B < x_M$이다. 이것은 $x_M \le B$와 순서 성질 (1)의 (i)에 의해 함께 성립하지 않는다. 따라서 그런 $B$는 없다.
- **아래로 유계이다.** 정의를 $K = 0$에 쓰면 자연수 $M_0$이 있어 $n \ge M_0$이면 $0 < x_n$이다. [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (1)을 $k = M_0$에 써서, $n \le M_0$인 모든 자연수 $n$에서 $|x_n| \le B_1$인 실수 $B_1$을 잡는다. 그런 $n$에서 순서 성질 (3)의 (iii)에 의해 $-B_1 \le -|x_n|$이고 절댓값 (6)에 의해 $-|x_n| \le x_n$이므로 $-B_1 \le x_n$이다. $b = \min\{-B_1, 0\}$으로 두면 절댓값 (10)에 의해 $b \le -B_1$이고 $b \le 0$이다. 자연수 $n$을 잡으면 순서 성질 (1)의 (iv)에 의해 $n \le M_0$이거나 $M_0 \le n$이다. 앞의 경우 $b \le -B_1 \le x_n$이고, 뒤의 경우 $b \le 0 < x_n$이다. 어느 경우든 순서 성질 (1)의 (v)에 의해 $b \le x_n$이다. 따라서 $(x_n)$은 아래로 유계이다.
- **수렴하지 않는다.** $(x_n)$이 수렴하면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 유계이고, [[sequence]]의 (3)에 의해 위로 유계이다. 이것은 위에서 보인 것과 어긋나므로 $(x_n)$은 수렴하지 않는다. 곧 [[limit-of-sequence]]의 뜻으로 발산한다.

$(x_n)$이 $-\infty$로 발산한다고 하자. (1)에 의해 $n$번째 항이 $-x_n$인 수열은 $\infty$로 발산하므로, 위에서 보인 것에 의해 그 수열은 위로 유계가 아니고 아래로 유계이다. 모든 $n$에서 $B \le x_n$인 실수 $B$가 있으면 순서 성질 (3)의 (iii)에 의해 모든 $n$에서 $-x_n \le -B$가 되어 앞의 것과 어긋나므로, $(x_n)$은 아래로 유계가 아니다. 모든 $n$에서 $b \le -x_n$인 실수 $b$를 잡으면 순서 성질 (3)의 (iii)과 (K9)에 의해 모든 $n$에서 $x_n \le -b$이므로, $(x_n)$은 위로 유계이다. $(x_n)$이 수렴하면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)와 [[sequence]]의 (3)에 의해 아래로 유계여야 하므로, $(x_n)$은 수렴하지 않는다.

끝으로 $(x_n)$이 $\infty$로도 $-\infty$로도 발산하면, 위의 두 결과에 의해 $(x_n)$은 아래로 유계이면서 아래로 유계가 아니다. 이것은 있을 수 없다.

**4의 증명.** 실수 $K$를 잡으면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < M$인 자연수 $M$이 있다. $n \ge M$인 자연수 $n$에서 순서 성질 (1)의 (v)에 의해 $K < n$이다. 따라서 $n$번째 항이 $n$인 수열은 $\infty$로 발산한다. $n$번째 항이 $-n$인 수열에 대하여, $n$번째 항이 $-(-n)$인 수열은 (K9)에 의해 모든 $n$에서 항이 $n$이므로 [[sequence]]의 진술(수열의 같음)에 의해 $n$번째 항이 $n$인 수열과 같고, $\infty$로 발산한다. (1)에 의해 $n$번째 항이 $-n$인 수열은 $-\infty$로 발산한다.

**5의 증명.** $(x_n)$이 단조증가라 하자. $\infty$로 발산하면 (3)에 의해 위로 유계가 아니다. 거꾸로 위로 유계가 아니라고 하고 실수 $K$를 잡는다. $K$는 "모든 자연수 $n$에서 $x_n \le K$"를 만족하지 않으므로 $x_M \le K$가 아닌 자연수 $M$이 있고, 순서 성질 (1)의 (iii)에 의해 $K < x_M$이다. $n \ge M$인 자연수 $n$에서 [[sequence]]의 (4)에 의해 $x_M \le x_n$이므로 순서 성질 (1)의 (v)에 의해 $K < x_n$이다. 따라서 $(x_n)$은 $\infty$로 발산한다. 둘째 문장: $(x_n)$이 위로 유계이면 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 수렴하고, 위로 유계가 아니면 방금 보인 것에 의해 $\infty$로 발산한다. (3)에 의해 $\infty$로 발산하는 수열은 수렴하지 않으므로 둘이 함께 일어나지는 않는다.

$(x_n)$이 단조감소라 하자. $-\infty$로 발산하면 (3)에 의해 아래로 유계가 아니다. 거꾸로 아래로 유계가 아니라고 하고 실수 $K$를 잡으면, $K \le x_M$이 아닌 자연수 $M$, 곧 순서 성질 (1)의 (iii)에 의해 $x_M < K$인 $M$이 있다. $n \ge M$이면 [[sequence]]의 (4)에 의해 $x_n \le x_M$이므로 $x_n < K$이다. 따라서 $(x_n)$은 $-\infty$로 발산한다. 둘째 문장: 아래로 유계이면 [[monotone-convergence-theorem|단조수렴정리]]의 (2)에 의해 수렴하고, 아니면 $-\infty$로 발산하며, (3)에 의해 둘이 함께 일어나지는 않는다.

**6의 증명.** 이 증명에서 첨자열은 $(p_i)$로 쓴다. (i) $(x_n)$이 $\infty$로 발산하고 $(x_{p_i})$가 첨자열 $(p_i)$로 얻은 부분수열이라 하자. 실수 $K$를 잡으면 자연수 $M$이 있어 $n \ge M$이면 $K < x_n$이다. $i \ge M$인 자연수 $i$에서 [[subsequence]]의 (1)에 의해 $p_i \ge M$이므로 $K < x_{p_i}$이다. 따라서 $(x_{p_i})$는 $\infty$로 발산한다. $(x_n)$이 $-\infty$로 발산하면 (1)에 의해 $n$번째 항이 $-x_n$인 수열이 $\infty$로 발산하고, 그 수열의 첨자열 $(p_i)$로 얻은 부분수열의 $i$번째 항은 $-x_{p_i}$이다. 방금 보인 것에 의해 그 부분수열은 $\infty$로 발산하므로, (1)에 의해 $(x_{p_i})$는 $-\infty$로 발산한다.

(ii) $(x_n)$이 단조증가이고 부분수열 $(x_{p_i})$가 위로 유계가 아니라 하자. $(x_n)$이 위로 유계라면, 모든 $n$에서 $x_n \le B$인 실수 $B$에 대하여 [[subsequence]]의 (6)에 의해 모든 $i$에서 $x_{p_i} \le B$가 되어 가정과 어긋난다. 따라서 $(x_n)$은 위로 유계가 아니고 (5)에 의해 $\infty$로 발산한다. 단조감소이고 부분수열 $(x_{p_i})$가 아래로 유계가 아니면, 같은 [[subsequence]]의 (6)에 의해 $(x_n)$은 아래로 유계가 아니고 (5)에 의해 $-\infty$로 발산한다. 마지막 문장은 (3)을 부분수열에 쓴 것이다.

**7의 증명.** $(y_n)$을 $(x_n)$의 $J$-꼬리라 하자. [[subsequence]]의 (4)에 의해 $(y_n)$은 $(x_n)$의 부분수열이므로, $(x_n)$이 $\infty$로 발산하면 (6)의 (i)에 의해 $(y_n)$도 $\infty$로 발산한다. 거꾸로 $(y_n)$이 $\infty$로 발산한다고 하고 실수 $K$를 잡는다. 자연수 $M'$이 있어 $n \ge M'$이면 $K < y_n$이다. $M = M' + J$로 두면 $M$은 정수이고 순서 성질 (2)의 (iv)에 의해 $0 = 0 + 0 < M' + J$이므로 자연수이다. $n \ge M$인 자연수 $n$을 잡고 $m = n - J$로 둔다. $m$은 정수이고, $M' + J \le n$의 양변에 $-J$를 더하면 순서 성질 (2)의 (i)과 (K2), (K5), (K4)에 의해 $M' \le m$이다. $0 < M'$이므로 순서 성질 (1)의 (v)에 의해 $0 < m$이고, $m$은 자연수이다. $m + J = n$이므로 $y_m = x_{m+J} = x_n$이고, $m \ge M'$이므로 $K < y_m = x_n$이다. 따라서 $(x_n)$은 $\infty$로 발산한다.

$-\infty$의 경우: $n$번째 항이 $-x_n$인 수열의 $J$-꼬리는 $n$번째 항이 $-x_{n+J} = -y_n$인 수열이다. (1)에 의해 "$(x_n)$이 $-\infty$로 발산한다"는 "$n$번째 항이 $-x_n$인 수열이 $\infty$로 발산한다"와 같고, 방금 보인 것에 의해 이것은 "그 $J$-꼬리, 곧 $n$번째 항이 $-y_n$인 수열이 $\infty$로 발산한다"와 같으며, 다시 (1)에 의해 이것은 "$(y_n)$이 $-\infty$로 발산한다"와 같다.

**8의 증명.** $(x_n)$이 $\infty$로 발산한다고 하고 실수 $K$를 잡는다. 자연수 $M_1$이 있어 $n \ge M_1$이면 $K < x_n$이다. $M = \max\{M_1, N\}$으로 두면 (ㄱ)에 의해 $M$은 자연수이고, $n \ge M$이면 $K < x_n$이고 $x_n \le y_n$이므로 순서 성질 (1)의 (v)에 의해 $K < y_n$이다. $(y_n)$이 $-\infty$로 발산하면, 실수 $K$에 대하여 $n \ge M_1$이면 $y_n < K$인 자연수 $M_1$을 잡고 $M = \max\{M_1, N\}$으로 둔다. $n \ge M$이면 (ㄱ)에 의해 $x_n \le y_n < K$이다.

**9의 증명.** (i) 모든 $n$에서 $b \le y_n$인 실수 $b$를 잡는다. 실수 $K$를 잡고 정의를 $K - b$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $K - b < x_n$이다. 그런 $n$에서 $b \le y_n$이므로 순서 성질 (2)의 (iv)에 의해 $(K - b) + b < x_n + y_n$이고, (K2), (K5), (K4)에 의해 $(K - b) + b = K$이다. 따라서 $n$번째 항이 $x_n + y_n$인 수열은 $\infty$로 발산한다. $(y_n)$이 수렴하면 [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)와 [[sequence]]의 (3)에 의해 아래로 유계이고, $(y_n)$이 $\infty$로 발산하면 (3)에 의해 아래로 유계이다.

(ii) $0 < c$이면 순서 성질 (6)의 (i)에 의해 $0 < c^{-1}$이다. 실수 $K$를 잡고 정의를 $K c^{-1}$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $K c^{-1} < x_n$이다. 순서 성질 (4)의 (i)에 의해 $(K c^{-1}) c < x_n c$이고, (K1), (K2), (K8)의 (iii), (K4)에 의해 $(K c^{-1}) c = K$, $x_n c = c\,x_n$이다. 따라서 $n$번째 항이 $c\,x_n$인 수열은 $\infty$로 발산한다. $c < 0$이면 순서 성질 (3)의 (ii)에 의해 $0 < -c$이므로, 방금 보인 것에 의해 $n$번째 항이 $(-c)x_n$인 수열은 $\infty$로 발산한다. (K9)에 의해 $(-c)x_n = -(c\,x_n)$이므로 이것은 $n$번째 항이 $-(c\,x_n)$인 수열이고, (1)에 의해 $n$번째 항이 $c\,x_n$인 수열은 $-\infty$로 발산한다.

(iii) 순서 성질 (6)의 (i)에 의해 $0 < d^{-1}$이다. 실수 $K$를 잡고 $K' = \max\{K, 0\}$으로 두면 절댓값 (10)에 의해 $K \le K'$이고 $0 \le K'$이며, 순서 성질 (4)의 (iv)에 의해 $0 \le K' d^{-1}$이다. 정의를 $K' d^{-1}$에 써서 $n \ge M_1$이면 $K' d^{-1} < x_n$인 자연수 $M_1$을 잡고, $M = \max\{M_1, N\}$으로 둔다. $n \ge M$인 자연수 $n$을 잡는다. (ㄱ)에 의해 $K' d^{-1} < x_n$이고 $d \le y_n$이다. 먼저 $0 \le K' d^{-1} < x_n$이므로 $0 < x_n$이다. 순서 성질 (4)의 (i)에 의해 $(K' d^{-1}) d < x_n d$이고 위와 같이 $(K' d^{-1}) d = K'$이므로 $K' < d\,x_n$이다. $0 \le x_n$이고 $d \le y_n$이므로 순서 성질 (4)의 (iii)에 의해 $d\,x_n \le y_n x_n$이다. 따라서 순서 성질 (1)의 (v)와 (K1)에 의해 $K \le K' < d\,x_n \le x_n y_n$, 곧 $K < x_n y_n$이다.

"특히"의 두 경우: $(y_n)$이 양의 실수 $L$로 수렴하면, 순서 성질 (8)에 의해 $0 < L 2^{-1}$이므로 자연수 $N$이 있어 $n \ge N$이면 $|y_n - L| < L 2^{-1}$이고, 절댓값 (8)에 의해 $L - L 2^{-1} < y_n$이다. (K3), (K12)의 (i), (K7), (K8)의 (iii), (K4)에 의해 $L 2^{-1} + L 2^{-1} = L\bigl((1 + 1)2^{-1}\bigr) = L(2 \cdot 2^{-1}) = L$이므로, 양변에서 $L 2^{-1}$을 빼면 (K2), (K5), (K4)에 의해 $L - L 2^{-1} = L 2^{-1}$이고, $d = L 2^{-1}$로 두면 $n \ge N$에서 $d \le y_n$이다. $(y_n)$이 $\infty$로 발산하면 정의를 $K = 1$에 써서 $n \ge N$이면 $1 < y_n$인 자연수 $N$을 잡고, $d = 1$(순서 성질 (5)의 (ii)에 의해 양수)로 둔다.

**10의 증명.** (i) 정의를 $K = 0$에 쓴 것이다($-\infty$의 경우도 같다).

(ii) $z_n = x_n^{-1}$로 둔다. 절댓값 (9)에 의해 $|z_n| = |x_n|^{-1}$이고, 절댓값 (2)에 의해 $0 \le |x_n|$, $|x_n| \ne 0$이므로 $0 < |x_n|$이며 순서 성질 (6)의 (i)에 의해 $0 < |x_n|^{-1}$이다. 또 양의 실수 $t$에 대하여 순서 성질 (6)의 (i)에 의해 $t^{-1} \ne 0$이고 $t^{-1} t = 1$이므로, (K1)과 (K8)의 (iii)에 의해 $(t^{-1})^{-1} = t$이다.

$n$번째 항이 $|x_n|$인 수열이 $\infty$로 발산한다고 하고 양의 실수 $\varepsilon$을 잡는다. 순서 성질 (6)의 (i)에 의해 $0 < \varepsilon^{-1}$이고, 정의를 $\varepsilon^{-1}$에 쓰면 자연수 $M$이 있어 $n \ge M$이면 $\varepsilon^{-1} < |x_n|$이다. 순서 성질 (6)의 (ii)에 의해 $|x_n|^{-1} < (\varepsilon^{-1})^{-1} = \varepsilon$이므로 $|z_n - 0| = |z_n| < \varepsilon$이다. 따라서 $(z_n)$은 $0$으로 수렴한다.

거꾸로 $(z_n)$이 $0$으로 수렴한다고 하고 실수 $K$를 잡는다. $K' = \max\{K, 1\}$로 두면 절댓값 (10)에 의해 $K \le K'$이고 $1 \le K'$이며, 순서 성질 (5)의 (ii)와 (1)의 (v)에 의해 $0 < K'$이고 (6)의 (i)에 의해 $0 < K'^{-1}$이다. 자연수 $M$이 있어 $n \ge M$이면 $|z_n - 0| < K'^{-1}$, 곧 $0 < |x_n|^{-1} < K'^{-1}$이다. 순서 성질 (6)의 (ii)에 의해 $(K'^{-1})^{-1} < (|x_n|^{-1})^{-1}$, 곧 $K' < |x_n|$이고, $K \le K'$이므로 $K < |x_n|$이다. 따라서 $n$번째 항이 $|x_n|$인 수열은 $\infty$로 발산한다.

(iii) 모든 $n$에서 $0 < x_n$이면 절댓값 (1)에 의해 $|x_n| = x_n$이므로, [[sequence]]의 진술(수열의 같음)에 의해 $n$번째 항이 $|x_n|$인 수열은 $(x_n)$이다. 모든 $n$에서 $0 \ne x_n$이므로 (ii)에서 첫 문장이 나온다. 모든 $n$에서 $x_n < 0$이면 절댓값 (1)에 의해 $|x_n| = -x_n$이므로 $n$번째 항이 $|x_n|$인 수열은 $n$번째 항이 $-x_n$인 수열이다. (1)에 의해 $(x_n)$이 $-\infty$로 발산하는 것은 정확히 이 수열이 $\infty$로 발산할 때이고, (ii)에 의해 이것은 정확히 $(z_n)$이 $0$으로 수렴할 때이다.

**11의 증명.** (i) [[series-and-partial-sums|급수와 부분합]]의 (3)에 의해 $(s_n)$은 단조증가이다. 급수가 발산한다는 것은 그 항목의 정의에 의해 $(s_n)$이 발산한다는 것이다. (5)에 의해 $(s_n)$은 수렴하거나 $\infty$로 발산하고 둘이 함께 일어나지는 않는다. 따라서 $(s_n)$이 발산하면 $\infty$로 발산하고, 거꾸로 $\infty$로 발산하면 (3)에 의해 발산한다.

(ii) [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 조화급수의 부분합 수열은 단조증가이고 위로 유계가 아니므로, (5)에 의해 $\infty$로 발산한다. $\blacksquare$
:::

## 예시와 반례

:::example[단조가 아니지만 $\infty$로 발산하는 수열]
$x_n = n + 2(-1)^n$인 수열 $(x_n)$을 생각합니다. [[power-of-a-real-number|실수의 거듭제곱]]의 (4)와 (2)의 (iv), [[absolute-value|절댓값]]의 (3), (1)에 의해 $|(-1)^n| = |-1|^n = 1^n = 1$이므로, 절댓값의 (7)에 의해 $-1 \le (-1)^n$이고 [[order-properties-of-reals|순서 성질]]의 (4)의 (iii)에 의해 $-2 \le 2(-1)^n$입니다. 그래서 모든 $n$에서 $n - 2 \le x_n$입니다(순서 성질 (2)의 (i)). $n$번째 항이 $n$인 수열은 (4)에 의해 $\infty$로 발산하고 모든 항이 $-2$인 상수 수열은 아래로 유계이므로, (9)의 (i)에 의해 $n$번째 항이 $n - 2$인 수열은 $\infty$로 발산합니다. (8)을 $N = 1$로 쓰면 $(x_n)$도 $\infty$로 발산합니다.

그러나 $(x_n)$은 단조가 아닙니다. 거듭제곱의 (1)과 [[real-number-arithmetic]]의 (K12)의 (iii)에 의해 $(-1)^1 = -1$, $(-1)^2 = (-1)(-1) = 1$, $(-1)^3 = 1 \cdot (-1) = -1$이므로 $x_1 = -1$, $x_2 = 4$, $x_3 = 1$입니다. $x_3 < x_2$이므로 단조증가가 아니고, $x_1 < x_2$이므로 단조감소도 아닙니다. 항이 내려가는 때가 있어도, 내려간 값마저 $n - 2$보다 작지 않으므로 어떤 높이든 결국 넘어 다시 내려오지 않습니다.
:::

:::example[$n$번째 항이 $n^2 - 10n$인 수열]
(K3), (K12)와 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $n^2 - 10n = n(n - 10)$입니다. $n \ge 11$이면 순서 성질 (2)의 (i)에 의해 $n - 10 \ge 11 - 10 = 1$입니다. $n$번째 항이 $n$인 수열은 (4)에 의해 $\infty$로 발산하므로, (9)의 (iii)을 $y_n = n - 10$, $d = 1$, $N = 11$로 쓰면 $n$번째 항이 $n(n - 10)$인 수열은 $\infty$로 발산합니다.

이 수열의 처음 열 개의 항은 음수이거나 $0$입니다. 예를 들어 $5^2 - 10 \cdot 5 = 25 - 50 = -25$이고, $10^2 - 10 \cdot 10 = 0$입니다. $\infty$로 발산한다는 것은 어느 번호부터의 항에 관한 말이므로 처음 유한 개의 항은 상관이 없습니다((7)).
:::

:::counterexample[$n$번째 항이 $(-1)^n n$인 수열]
$x_n = (-1)^n n$으로 둡니다. 자연수 $m$에 대하여 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (ii), (iv)와 (1)에 의해 $(-1)^{2m} = \bigl((-1)^2\bigr)^m = 1^m = 1$이고 $(-1)^{2m+1} = (-1)^{2m}(-1) = -1$이므로, $x_{2m} = 2m$이고 $x_{2m+1} = -(2m + 1)$입니다.

$(x_n)$은 $\infty$로 발산하지 않습니다. 발산한다면 (10)의 (i)에 의해 $n \ge M$이면 $0 < x_n$인 자연수 $M$이 있는데, $0 < M$이므로 순서 성질 (2)의 (ii)와 (K3), (K7)에 의해 $M < M + M = 2M < 2M + 1$이고, 자연수 $n = 2M + 1$에서 $x_n = -(2M + 1) < 0$입니다. $-\infty$로 발산한다면 (10)의 (i)에 의해 $n \ge M$이면 $x_n < 0$인 자연수 $M$이 있는데, 위와 같이 $M < 2M$이고 $n = 2M$에서 $x_n = 2M > 0$입니다. 따라서 $(x_n)$은 $-\infty$로 발산하지도 않습니다.

한편 절댓값 (4), (1)과 첫째 예시의 계산 $|(-1)^n| = 1$에 의해 $|x_n| = |(-1)^n|\,|n| = 1 \cdot n = n$이므로, $n$번째 항이 $|x_n|$인 수열은 (4)에 의해 $\infty$로 발산하고, $x_n \ne 0$입니다(절댓값 (2)). (10)의 (ii)에 의해 $n$번째 항이 $x_n^{-1}$인 수열은 $0$으로 수렴합니다. 역수가 $0$으로 수렴해도 $\pm\infty$ 어느 쪽으로도 발산하지 않을 수 있으므로, (10)의 (iii)에는 항의 부호에 관한 가정이 들어 있습니다.
:::

:::counterexample[$\infty$로 발산하는 수열과 $-\infty$로 발산하는 수열의 합]
$x_n = n$, $y_n = 3 - n$으로 둡니다. $-y_n = n - 3$이고, (4)와 (9)의 (i)(모든 항이 $-3$인 상수 수열은 아래로 유계)에 의해 $n$번째 항이 $n - 3$인 수열은 $\infty$로 발산하므로, (1)에 의해 $(y_n)$은 $-\infty$로 발산합니다. 그런데 $x_n + y_n = 3$이므로 합의 수열은 [[basic-limits]]의 (1)에 의해 $3$으로 수렴합니다.

$y'_n = (-1)^n - n$으로 바꾸면, $-y'_n = n + \bigl(-(-1)^n\bigr)$입니다. 첫째 예시의 계산처럼 $|(-1)^n| = 1$이므로 [[absolute-value|절댓값]]의 (7)에 의해 $-1 \le (-1)^n \le 1$이고, 순서 성질 (3)의 (iii)에 의해 $-1 \le -(-1)^n$이므로, (4)와 (9)의 (i)에 의해 $n$번째 항이 $-y'_n$인 수열은 $\infty$로 발산하고 (1)에 의해 $(y'_n)$은 $-\infty$로 발산합니다. 이때 $x_n + y'_n = (-1)^n$이고, 이 수열은 [[power-of-a-real-number|실수의 거듭제곱]]의 (5)와 [[basic-limits]]의 (3)에 의해 발산하지만, 모든 항이 $1$ 이하이고 $-1$ 이상이므로 (3)에 의해 $\infty$로도 $-\infty$로도 발산하지 않습니다. 그래서 (9)의 (i)의 "$(y_n)$이 아래로 유계"를 "$(y_n)$이 $-\infty$로 발산"으로 바꾸면, 합의 수열은 수렴할 수도 있고 수렴하지도 $\pm\infty$로 발산하지도 않을 수도 있습니다.
:::

## 확인 질문

:::check[$(x_n)$이 $\infty$로 발산하면 $n$번째 항이 $x_n^2$인 수열은 어떻게 되는가?]
$\infty$로 발산합니다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $x_n^2 = x_n x_n$이므로, (9)의 (iii)의 "특히"를 $(y_n) = (x_n)$으로 쓰면 됩니다. $(x_n)$이 $\infty$로 발산하므로 $(y_n)$도 $\infty$로 발산하는 경우에 해당합니다.
:::

:::check[$(x_n)$이 $\infty$로, $(y_n)$이 $-\infty$로 발산하면 $n$번째 항이 $x_n - y_n$인 수열은 어떻게 되는가?]
$\infty$로 발산합니다. (1)에 의해 $n$번째 항이 $-y_n$인 수열은 $\infty$로 발산하고, (3)에 의해 아래로 유계입니다. (9)의 (i)에 의해 $n$번째 항이 $x_n + (-y_n) = x_n - y_n$인 수열은 $\infty$로 발산합니다. 반례의 합과 달리 차에서는 두 수열이 같은 쪽으로 밉니다.
:::
